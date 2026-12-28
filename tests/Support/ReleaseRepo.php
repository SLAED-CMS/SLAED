<?php

declare(strict_types=1);

namespace Tests\Support;

# A scratch git repository for the tools of a release: their copies, the test keys and a host without an answer in the core, one small file of every kind a build looks at
trait ReleaseRepo
{
    private static string $work = '';
    private static array $run = [];

    # Build the scratch repository and run the history of the class on it once
    public static function setUpBeforeClass(): void
    {
        require_once BASE_DIR.'/core/classes/update.php';
        self::$work = str_replace('\\', '/', sys_get_temp_dir()).'/slaed_'.strtolower(substr(strrchr(self::class, '\\'), 1)).'_'.getmypid();
        self::deleteTree(self::$work);
        mkdir(self::$work, 0777, true);
        self::addRepo();
        self::setScenario();
    }

    # Remove the scratch repository after the class
    public static function tearDownAfterClass(): void
    {
        self::deleteTree(self::$work);
    }

    # Remove a scratch tree whole, read-only git objects included
    private static function deleteTree(string $dir): void
    {
        if (!is_dir($dir)) return;
        $walk = new \RecursiveIteratorIterator(new \RecursiveDirectoryIterator($dir, \FilesystemIterator::SKIP_DOTS), \RecursiveIteratorIterator::CHILD_FIRST);
        foreach ($walk as $item) {
            chmod($item->getPathname(), 0777);
            $item->isDir() ? rmdir($item->getPathname()) : unlink($item->getPathname());
        }
        rmdir($dir);
    }

    # Run a program in the scratch repository with the given input: exit code and both streams together
    private static function getRun(array $cmd, string $input = ''): array
    {
        $proc = proc_open($cmd, [0 => ['pipe', 'r'], 1 => ['pipe', 'w'], 2 => ['pipe', 'w']], $pipes, self::$work.'/repo');
        fwrite($pipes[0], $input);
        fclose($pipes[0]);
        $out = (string)stream_get_contents($pipes[1]);
        $err = (string)stream_get_contents($pipes[2]);
        fclose($pipes[1]);
        fclose($pipes[2]);
        return ['code' => proc_close($proc), 'out' => $out.$err];
    }

    # One tool of the scratch repository without OPcache: on Windows CLI processes share one cache, and a rewritten update.php could run as compiled two seconds before
    private static function getTool(string $tool, array $args, string $input = ''): array
    {
        return self::getRun(array_merge([PHP_BINARY, '-d', 'opcache.enable_cli=0', 'tools/'.$tool.'.php'], $args), $input);
    }

    # git in the scratch repository, quiet and with a fixed author
    private static function setGit(array $args): void
    {
        $res = self::getRun(array_merge(['git', '-c', 'user.name=Test', '-c', 'user.email=test@slaed.net', '-c', 'core.autocrlf=false'], $args));
        if ($res['code'] !== 0) throw new \RuntimeException('git '.implode(' ', $args).': '.$res['out']);
    }

    # Write a file of the scratch repository
    private static function setFile(string $path, string $text): void
    {
        $file = self::$work.'/repo/'.$path;
        if (!is_dir(dirname($file))) mkdir(dirname($file), 0777, true);
        file_put_contents($file, $text);
    }

    # The version a tree names, committed with a tag
    private static function setRelease(string $ver, string $text = ''): void
    {
        self::setFile('core/version.php', "<?php\ndefine('SL_VERSION', '".$ver."');\ndefine('SL_CODENAME', 'Test');\n");
        self::setGit(['add', '-A']);
        self::setGit(['commit', '-q', '-m', $text !== '' ? $text : 'Release '.$ver]);
        self::setGit(['tag', 'v'.$ver]);
    }

    # The keys of a key file pair: the factory keys a site of that tree trusts
    private static function getFileKeys(string $pri, string $rec): array
    {
        $read = static fn(string $file): string => (string)json_decode((string)file_get_contents($file), true)['pub'];
        return ['kseq' => 0, 'primary' => $read($pri), 'recovery' => $read($rec), 'revoked' => []];
    }

    # Lay the files of the repository out, nothing committed yet
    private static function addRepo(): void
    {
        $repo = self::$work.'/repo';
        mkdir($repo);
        $copy = ['tools/release.php', 'tools/sign.php', 'core/classes/update.php', 'tests/Fixtures/update/primary.key', 'tests/Fixtures/update/recovery.key', '.gitattributes',
            '.gitignore'];
        foreach ($copy as $path) {
            self::setFile($path, (string)file_get_contents(BASE_DIR.'/'.$path));
        }
        $test = self::getFileKeys($repo.'/tests/Fixtures/update/primary.key', $repo.'/tests/Fixtures/update/recovery.key');
        $code = (string)file_get_contents($repo.'/core/classes/update.php');
        $want = ['PRIMARY' => $test['primary'], 'RECOVERY' => $test['recovery'], 'HOST' => 'https://slaed.invalid'];
        foreach ($want as $name => $val) $code = preg_replace('#const '.$name." = '[^']*'#", 'const '.$name." = '".$val."'", $code);
        self::setFile('core/classes/update.php', $code);
        $files = ['public/sitemap.xml' => "<urlset/>\n", 'composer.json' => '{"require":{"php":">=8.4"}}', 'README.md' => "# Test\n", 'config/global.php' => "<?php\nreturn [];\n",
            'config/header.php' => "<?php\n", 'public/robots.txt' => "User-agent: *\n", 'public/index.php' => "<?php\n", 'public/update.php' => "<?php\n# one\n",
            'setup/sql/table.sql' => "-- table\n", 'storage/update/sql/table_update6_3.sql' => "-- update\n", 'core/system.php' => "<?php\n# one\n",
            'modules/news/index.php' => "<?php\n# news\n", 'docs/a.md' => "# a\n", 'modules/master/api.php' => "<?php\n# master\n",
            'modules/changelog/index.php' => "<?php\n# changelog\n", 'public/templates/aurora/partials/changelog.html' => "<div></div>\n",
            'config/modules.php' => "<?php\nreturn [\n    'modules' => [\n        'admins' => [\n            'lang' => '_ADMINS',\n            'active' => '1',\n        ],\n"
                ."        'changelog' => [\n            'lang' => '_CHANGELOG',\n            'active' => '1',\n        ],\n        'news' => [\n            'lang' => '_NEWS',\n"
                ."            'active' => '1',\n        ],\n    ],\n];\n"];
        foreach ($files as $path => $text) self::setFile($path, $text);
        self::setGit(['init', '-q']);
    }
}
