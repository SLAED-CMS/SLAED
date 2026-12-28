<?php

declare(strict_types=1);

namespace Tests\Unit;

use PHPUnit\Framework\Attributes\Test;
use PHPUnit\Framework\TestCase;
use Tests\Support\ReleaseRepo;
use Update;

# What the window tools/release.ps1 leans on: the check of a key without a signature, the tag a build sets by itself, the state of a release, and its own names and texts
final class ReleaseWindowTest extends TestCase
{
    use ReleaseRepo;

    # What release.php state answers in the scratch repository
    private static function getState(): array
    {
        return json_decode(self::getTool('release', ['state'])['out'], true) ?: [];
    }

    # A build that sets its tag, with the commits the tag and HEAD stand on afterwards
    private static function getTagBuild(string $ver): array
    {
        $res = self::getTool('release', ['build', 'v'.$ver, '--tag', '--max=5']);
        foreach (['tag' => 'refs/tags/v'.$ver, 'head' => 'HEAD'] as $key => $name) $res[$key] = trim(self::getRun(['git', 'rev-parse', '-q', '--verify', $name])['out']);
        return $res;
    }

    # One release on its way from an empty folder to the publication, with an origin of its own
    private static function setScenario(): void
    {
        $dir = 'storage/release/8.0.0';
        $key = '--key=tests/Fixtures/update/primary.key';
        $code = (string)file_get_contents(self::$work.'/repo/core/classes/update.php');
        self::setRelease('8.0.0');
        self::setGit(['tag', '-d', 'v8.0.0']);
        $run = ['noorigin' => self::getState()];
        self::setGit(['init', '-q', '--bare', self::$work.'/origin.git']);
        self::setGit(['remote', 'add', 'origin', self::$work.'/origin.git']);
        $run['other'] = self::getTagBuild('8.0.9');
        $run['first'] = self::getTagBuild('8.0.0');
        $run['check'] = self::getTool('sign', ['--check', $key], "slaed-test\n");
        $run['badpass'] = self::getTool('sign', ['--check', $key], "wrong-pass\n");
        $run['badrole'] = self::getTool('sign', ['--check', '--key=tests/Fixtures/update/recovery.key'], "slaed-test\n");
        $run['built'] = self::getState();
        self::getTool('sign', ['8.0.0', $key], "y\nslaed-test\n");
        $run['signed'] = self::getState();
        self::setFile('docs/a.md', "# b\n");
        self::setGit(['commit', '-q', '-a', '-m', 'Later']);
        $run['later'] = self::getState();
        $run['moved'] = self::getTagBuild('8.0.0');
        $man = json_decode((string)file_get_contents(self::$work.'/repo/'.$dir.'/manifest-stable.json'), true);
        self::setFile($dir.'/rehearsal.json', json_encode(['version' => '8.0.0', 'from' => '', 'full' => $man['full']['sha256'], 'delta' => null]));
        $run['green'] = self::getState();
        self::setGit(['push', '-q', 'origin', 'refs/tags/v8.0.0']);
        self::setFile($dir.'/published.json', json_encode(['version' => '8.0.0', 'time' => $man['time']]));
        $run['sent'] = self::getState();
        self::setFile($dir.'/published.json', json_encode(['version' => '8.0.0', 'time' => $man['time'] - 1]));
        self::setFile('core/classes/update.php', preg_replace("#const PRIMARY = '[^']*'#", "const PRIMARY = '".base64_encode(str_repeat('k', 32))."'", $code));
        $run['badkey'] = self::getTool('sign', ['--check', $key], "slaed-test\n");
        $run['again'] = self::getState();
        self::setGit(['commit', '-q', '-a', '-m', 'Last']);
        $run['taken'] = self::getTagBuild('8.0.0') + ['zip' => is_file(self::$work.'/repo/'.$dir.'/slaed-8.0.0.zip')];
        self::$run = $run;
    }

    # sign.php --check opens the key file and compares it with the key in force; it signs nothing, so a wrong password shows before a build
    #[Test]
    public function aKeyIsCheckedWithoutSigning(): void
    {
        $run = self::$run;
        $keys = self::getFileKeys(BASE_DIR.'/tests/Fixtures/update/primary.key', BASE_DIR.'/tests/Fixtures/update/recovery.key');
        $this->assertSame(0, $run['check']['code'], 'The right password was refused: '.$run['check']['out']);
        $this->assertStringContainsString(trim(chunk_split(Update::getKeyPrint(base64_decode($keys['primary'])), 4, ' ')), $run['check']['out']);
        foreach (['badpass' => 'wrong password', 'badrole' => 'is the recovery key', 'badkey' => 'not the primary key in force'] as $name => $why) {
            $this->assertSame(1, $run[$name]['code'], $name.' passed the check');
            $this->assertStringContainsString($why, $run[$name]['out']);
        }
        $this->assertFalse($run['built']['signed'], 'The check left a signature');
    }

    # build --tag puts the tag on HEAD and moves it there until origin holds it; a version the code does not name leaves no tag behind
    #[Test]
    public function aBuildSetsItsTag(): void
    {
        $run = self::$run;
        foreach (['first', 'moved'] as $name) {
            $this->assertSame(0, $run[$name]['code'], $name.' did not build: '.$run[$name]['out']);
            $this->assertSame($run[$name]['head'], $run[$name]['tag'], $name.' left the tag off HEAD');
        }
        $this->assertNotSame($run['first']['tag'], $run['moved']['tag'], 'The tag did not move');
        $this->assertStringContainsString('does not name 8.0.9', $run['other']['out']);
        $this->assertSame('', $run['other']['tag'], 'A refused build left its tag');
        $this->assertStringContainsString('is on origin already', $run['taken']['out'], 'A published tag was built again');
        $this->assertSame($run['moved']['tag'], $run['taken']['tag'], 'A published tag moved');
        $this->assertTrue($run['taken']['zip'], 'A refused build wiped the published archive');
    }

    # The state names each stage a release has passed: built from which commit, signed, rehearsed, its tag on origin, published with the signature that lies there
    #[Test]
    public function theStateFollowsTheRelease(): void
    {
        $run = self::$run;
        $this->assertSame(['8.0.0', null, '', false], [$run['noorigin']['version'], $run['noorigin']['origin'], $run['noorigin']['built'], $run['noorigin']['dirty']]);
        $this->assertArrayHasKey('master', $run['noorigin'], 'The state does not say whether the master takes a release');
        $this->assertNull($run['noorigin']['master'], 'A master that does not answer passes for one that is on or off');
        $this->assertSame([$run['first']['head'], false, false], [$run['built']['built'], $run['built']['signed'], $run['built']['origin']]);
        $this->assertSame([true, false, false], [$run['signed']['signed'], $run['signed']['green'], $run['signed']['sent']]);
        $this->assertGreaterThan(time() + 40 * 86400, $run['signed']['expires']);
        $this->assertSame(['Later', $run['first']['head'], $run['moved']['head']], [$run['later']['text'], $run['later']['built'], $run['later']['commit']],
            'A build of an older commit cannot be told from one of HEAD');
        $this->assertSame([false, true], [$run['green']['signed'], $run['green']['green']], 'A rebuild kept the old signature');
        $this->assertSame([true, true, false], [$run['sent']['origin'], $run['sent']['sent'], $run['sent']['dirty']]);
        $this->assertSame([true, false, true], [$run['again']['origin'], $run['again']['sent'], $run['again']['dirty']], 'A newer signature passed for the published one');
    }

    # The script stays pure ASCII, as PowerShell 5.1 reads it in the code page of the machine, and every text and control it names stands in release.xaml
    #[Test]
    public function theWindowFindsEveryTextAndControl(): void
    {
        $code = (string)file_get_contents(BASE_DIR.'/tools/release.ps1');
        $view = (string)file_get_contents(BASE_DIR.'/tools/release.xaml');
        $this->assertSame(1, preg_match('/^[\x09\x0A\x0D\x20-\x7E]*$/D', $code), 'tools/release.ps1 holds a character outside ASCII');
        $this->assertNotFalse(simplexml_load_string($view), 'tools/release.xaml is not well-formed');
        preg_match_all('/<s:String x:Key="(\w+)"/', $view, $hit);
        $texts = $hit[1];
        preg_match_all('/x:Name="(\w+)"/', $view, $hit);
        $names = $hit[1];
        preg_match_all('/\$ui\.(\w+)/', $code, $hit);
        $this->assertSame([], array_values(array_diff(array_unique($hit[1]), $names)), 'The script names a control the window lacks');
        preg_match_all("/Get-Text '(\w+)'|'((?:St|Hub|File|Er)[A-Z]\w*)'/", $code, $hit);
        $want = array_unique(array_filter(array_merge($hit[1], $hit[2])));
        foreach (['Key', 'Make', 'Sign', 'Test', 'Send'] as $step) {
            array_push($want, $step.'Wait');
            foreach (['Mark', 'Text'] as $part) $this->assertContains($step.$part, $names, 'The step '.$step.' has no line in the window');
        }
        array_push($want, 'GoMake', 'GoSign', 'GoTest', 'GoRenew');
        $this->assertGreaterThan(40, count($want));
        $this->assertSame([], array_values(array_diff($want, $texts)), 'The script names a text the window lacks');
        $this->assertSame([], array_values(array_filter($texts, static fn(string $one): bool => !in_array($one, $want, true))), 'A text of the window is never shown');
    }

    # Each refusal the window explains is one the tools still print, and its question about the size reads both sentences of the build
    #[Test]
    public function theWindowKnowsTheRefusalsOfTheTools(): void
    {
        $code = (string)file_get_contents(BASE_DIR.'/tools/release.ps1');
        $said = '';
        foreach (['release', 'sign', 'rehearse'] as $tool) $said .= (string)file_get_contents(BASE_DIR.'/tools/'.$tool.'.php');
        preg_match_all("/^    '([^']+)' = 'Er\w+'$/m", $code, $hit);
        $this->assertGreaterThan(15, count($hit[1]));
        foreach ($hit[1] as $part) {
            if (!str_starts_with($part, 'SQLSTATE')) $this->assertStringContainsString($part, $said, 'No tool prints "'.$part.'" any more');
        }
        $this->assertSame(1, preg_match("/-match '(the full archive [^']+)'/", $code, $ask));
        preg_match_all("/sprintf\('([^']*the full archive[^']*--max=<MB>[^']*)'/", $said, $hit);
        $this->assertCount(2, $hit[1], 'The build asks about the size in other words');
        foreach ($hit[1] as $line) $this->assertMatchesRegularExpression('/'.$ask[1].'/', sprintf($line, 60.4, 69.1));
    }

    # Windows PowerShell itself reads the script without a syntax error
    #[Test]
    public function theScriptParses(): void
    {
        if (PHP_OS_FAMILY !== 'Windows') $this->markTestSkipped('The window of a release runs on Windows only');
        $file = str_replace("'", "''", BASE_DIR.'/tools/release.ps1');
        $ask = "\$bad = \$null; [void][Management.Automation.Language.Parser]::ParseFile('".$file."', [ref]\$null, [ref]\$bad); 'errors ' + \$bad.Count; "
            .'$bad | ForEach-Object { $_.Message }';
        $res = self::getRun(['powershell.exe', '-NoProfile', '-NonInteractive', '-Command', $ask]);
        $this->assertSame('errors 0', trim($res['out']));
    }
}
