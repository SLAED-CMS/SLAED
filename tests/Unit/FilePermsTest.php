<?php

declare(strict_types=1);

namespace Tests\Unit;

use PHPUnit\Framework\Attributes\Test;
use PHPUnit\Framework\TestCase;

# The write check of a settings page: checkFileChmod() gives a path PHP owns the bits of its owner alone and warns where PHP still cannot write
final class FilePermsTest extends TestCase
{
    private static string $body = '';

    private static string $dir = '';

    # Lift the helper out of core/system.php by name with its constant as a literal, since the file needs a request to load and a copied body would drift
    public static function setUpBeforeClass(): void
    {
        $code = (string)file_get_contents(dirname(__DIR__, 2).'/core/system.php');
        $from = strpos($code, 'function checkFileChmod(');
        $to = ($from === false) ? false : strpos($code, "\n}\n", $from);
        if ($from === false || $to === false) throw new \RuntimeException('checkFileChmod() is gone from core/system.php');
        self::$body = substr($code, $from, $to - $from + 3);
        if (!function_exists('checkFileChmod')) eval(str_replace('_ERRORPERM', "'is closed'", self::$body));
        self::$dir = str_replace('\\', '/', sys_get_temp_dir()).'/slaed_perms_'.bin2hex(random_bytes(4));
        mkdir(self::$dir);
    }

    # Give the scratch paths their rights back before removing them, since a test may leave one closed
    public static function tearDownAfterClass(): void
    {
        foreach (glob(self::$dir.'/*') ?: [] as $path) {
            chmod($path, 0700);
            is_dir($path) ? rmdir($path) : unlink($path);
        }
        rmdir(self::$dir);
    }

    # A path with the mode given, and the mode as the file system reports it back
    private function getPath(string $name, int $mode, bool $isdir = false): string
    {
        $path = self::$dir.'/'.$name;
        $isdir ? mkdir($path) : file_put_contents($path, "<?php\n");
        chmod($path, $mode);
        clearstatcache(true, $path);
        return $path;
    }

    # Permission bits of a path, read past the stat cache
    private function getMode(string $path): int
    {
        clearstatcache(true, $path);
        return fileperms($path) & 0777;
    }

    # The check names no mode for everybody and writes no trial file into the configuration
    #[Test]
    public function theCheckOpensNothingToOthers(): void
    {
        foreach (['chmod.php', 'file_put_contents', 'unlink'] as $bad) $this->assertStringNotContainsString($bad, self::$body);
        $this->assertDoesNotMatchRegularExpression('#\b0?(666|777)\b#', self::$body);
        $this->assertStringContainsString('? 0700 : 0600', self::$body);
    }

    # A path that is not there and a path PHP writes already answer nothing, and the mode of the second stays as it was
    #[Test]
    public function aWritablePathIsLeftAlone(): void
    {
        $this->assertSame('', checkFileChmod(self::$dir.'/none.php'));
        $path = $this->getPath('open.php', 0644);
        $was = $this->getMode($path);
        $this->assertSame('', checkFileChmod($path));
        $this->assertSame($was, $this->getMode($path), 'a file PHP writes got another mode');
    }

    # Where PHP owns the path and is no root, the owner gets its bits back and the group and the others keep theirs; elsewhere the path stays closed and is named
    #[Test]
    public function aClosedPathGetsTheOwnerBitsAlone(): void
    {
        $file = $this->getPath('shut.php', 0440);
        $fold = $this->getPath('shut', 0555, true);
        if (is_writable($file)) $this->markTestSkipped('This account writes a file whatever its mode');
        $got = [checkFileChmod($file), checkFileChmod($fold)];
        if (function_exists('posix_geteuid')) {
            $this->assertSame(['', ''], $got);
            $this->assertSame([0640, 0755], [$this->getMode($file), $this->getMode($fold)]);
        } else {
            $this->assertSame($file.' is closed', $got[0]);
            $this->assertFalse(is_writable($file), 'a file PHP does not own was opened');
        }
    }
}
