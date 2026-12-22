<?php
declare(strict_types=1);

namespace Tests\Unit;

use PHPUnit\Framework\Attributes\DataProvider;
use PHPUnit\Framework\Attributes\Test;
use PHPUnit\Framework\TestCase;

# docs/PERFORMANCE.md, section "Copies Without Comments": a visitor receives the own stylesheets and scripts without their comments, and a doubtful file as it lies on disk
class AssetCopyTest extends TestCase
{
    private const CSS = 'templates/one/assets/css/theme.css';
    private const JS = 'plugins/system/one.js';
    private array $saved = [];

    # Load the template layer and keep the configuration of the run, which the tests reshape
    protected function setUp(): void
    {
        if (!class_exists('Template', false)) require_once BASE_DIR.'/core/classes/template.php';
        $this->saved = $GLOBALS['conf'];
    }

    # Give the next test the configuration of the run back
    protected function tearDown(): void
    {
        $GLOBALS['conf'] = $this->saved;
    }

    # A script and its copy; an empty copy means that the source is served
    public static function getScripts(): array
    {
        return [
            'a string with slashes' => ["var a = 'http://x'; // One\nb();", "var a = 'http://x';\nb();"],
            'a whole line' => ["  // One\n  a();\n", "  a();\n"],
            'a division and an apostrophe' => ["a = b / c; // It's\nd = e / f;", "a = b / c;\nd = e / f;"],
            'a regular expression with quotes' => ["a = /['\"]\\/\\/[/]/g; // One", "a = /['\"]\\/\\/[/]/g;"],
            'a regular expression after return' => ['return /a\\/\\/b/; // One', 'return /a\\/\\/b/;'],
            'nested template literals' => ["a = `//\${b ? '`' : `/* \${c} */`} d`; /* One */\n", "a = `//\${b ? '`' : `/* \${c} */`} d`;\n"],
            'a comment that parts two words' => ['return/* One */a;', 'return a;'],
            'a comment that ends a statement' => ["a/* One\nTwo */b", "a\nb"],
            'a licence' => ["/*! One */\n// (c) Two\n/* Three */\na();", "/*! One */\n// (c) Two\na();"],
            'line ends of Windows' => ["// One\r\na();\r\n", "a();\r\n"],
            'an open string' => ["a = 'open\n", ''],
            'an open comment' => ['a(); /* open', ''],
            'an open template literal' => ['a = `open', ''],
            'a regular expression no rule finds' => ["if (a) /\"/.test(b);\nc = '//';", ''],
            'a module' => ["// One\nimport a from './b.js';\n", ''],
            'a script that asks for its own address' => ["// One\na = document.currentScript.src;\n", ''],
        ];
    }

    # A stylesheet and its copy; an empty copy means that the source is served
    public static function getStyles(): array
    {
        $back = '../../../../../templates/one/assets/css/';
        return [
            'a relative address' => ['a { b: url(../images/c.png) } /* One */', 'a { b: url('.$back.'../images/c.png) }'],
            'a quoted relative address' => ['a { b: url( "it\'s.png" ) }', 'a { b: url("'.$back.'it\'s.png") }'],
            'addresses that hold anywhere' => ["a { b: url(#c), url(/d.png), url(//e/f.png), url(https://g/h), url('data:i/*j*/') }", null],
            'a string with a comment' => ["a { content: '/* \\' */' } /* It's */\nb {}", "a { content: '/* \\' */' }\nb {}"],
            'a comment that parts two words' => ['a { b: c/* One */d }', 'a { b: c/**/d }'],
            'whole lines' => ["/* One\n Two */\na {}\n  /* Three */\nb {}", "a {}\nb {}"],
            'an open comment' => ['a {} /* open', ''],
            'an import' => ["/* One */\n@import 'a.css';", ''],
        ];
    }

    # Every script of the table gives the copy beside it, and a copy is not changed by a second pass
    #[Test]
    #[DataProvider('getScripts')]
    public function aScriptLosesItsCommentsAlone(string $text, string $want): void
    {
        $this->assertSame($want, \Template::getAssetCopy(self::JS, $text));
        if ($want !== '') $this->assertSame($want, \Template::getAssetCopy(self::JS, $want));
    }

    # Every stylesheet of the table gives the copy beside it, with a relative address turned to its place from below assets/
    #[Test]
    #[DataProvider('getStyles')]
    public function aStylesheetLosesItsCommentsAlone(string $text, ?string $want): void
    {
        $this->assertSame($want ?? $text, \Template::getAssetCopy(self::CSS, $text));
    }

    # Every own stylesheet and script of the release can be read for certain, so a page serves none of them with its comments
    #[Test]
    public function everyOwnFileOfTheReleaseHasACopy(): void
    {
        $own = (new \ReflectionClassConstant(\Template::class, 'OWNASSET'))->getValue();
        $list = array_filter(array_keys(\Template::getAssetVersions()), static fn(string $file): bool => preg_match($own, $file) === 1);
        foreach (['templates/aurora/assets/css/theme.css', 'templates/admin/assets/js/admin-ui.js', 'plugins/system/slaed.js'] as $file) $this->assertContains($file, $list);
        $this->assertSame([], preg_grep('#/vendor/|\.min\.|^plugins/(?!system/|presentation/)#', $list), 'A file of a vendor is taken for an own one');
        foreach ($list as $file) {
            $text = (string)file_get_contents(PUBLIC_DIR.'/'.$file);
            $copy = \Template::getAssetCopy($file, $text);
            $this->assertNotSame('', $copy, $file.' is served with its comments');
            $this->assertLessThanOrEqual(strlen($text) + 64 * substr_count($text, 'url('), strlen($copy), $file);
        }
    }

    # Every relative address of a copied stylesheet still names a file of the release
    #[Test]
    public function everyAddressOfACopyNamesAFile(): void
    {
        $hits = 0;
        foreach (preg_grep('#^templates/(?:aurora|admin)/assets/(?!vendor/).*\.css$#', array_keys(\Template::getAssetVersions())) as $file) {
            $copy = \Template::getAssetCopy($file, (string)file_get_contents(PUBLIC_DIR.'/'.$file));
            preg_match_all('#url\(["\']?(\.\./[^"\')?\#]+)#', $copy, $list);
            foreach ($list[1] as $url) {
                $path = 'assets/'.dirname($file).'/'.$url;
                while (preg_match('#(?:^|/)(?!\.\./)[^/]+/\.\./#', $path)) $path = preg_replace('#(^|/)(?!\.\./)[^/]+/\.\./#', '$1', $path, 1);
                $this->assertFileExists(PUBLIC_DIR.'/'.$path, $file.' names '.$url);
                $hits++;
            }
        }
        $this->assertGreaterThan(5, $hits, 'No stylesheet names a file by a relative address, so nothing was proven');
    }

    # A page prints the copy the map knows under the version of its source, and dev_mode the source itself
    #[Test]
    public function aPagePrintsTheCopyTheMapKnows(): void
    {
        $GLOBALS['conf']['derived'] = ['version' => [self::CSS => 'abcdef0123', self::JS => '0123abcdef'], 'copy' => [self::CSS => true]];
        $GLOBALS['conf']['dev_mode'] = '0';
        $this->assertSame('/assets/'.self::CSS.'?v=abcdef0123', \Template::getAssetUrl(self::CSS));
        $this->assertSame('/'.self::JS.'?v=0123abcdef', \Template::getAssetUrl(self::JS), 'A file without a copy is served as it is');
        $GLOBALS['conf']['dev_mode'] = '1';
        $this->assertSame('/'.self::CSS, \Template::getAssetUrl(self::CSS), 'dev_mode shows the source');
    }

    # The copies are written once, follow their sources, can be read by the web server under any umask, and a closed folder leaves the sources in service
    #[Test]
    public function theCopiesFollowTheirSourcesAndAClosedFolderHasNone(): void
    {
        $work = str_replace('\\', '/', sys_get_temp_dir()).'/slaed_copy_'.getmypid();
        mkdir($work);
        try {
            $text = (string)shell_exec(escapeshellarg(PHP_BINARY).' '.escapeshellarg(dirname(__DIR__).'/Support/copy_probe.php').' '.escapeshellarg($work).' 2>&1');
            $out = json_decode($text, true);
            $this->assertIsArray($out, 'The copy probe did not return JSON: '.$text);
        } finally {
            foreach (new \RecursiveIteratorIterator(new \RecursiveDirectoryIterator($work, \FilesystemIterator::SKIP_DOTS), \RecursiveIteratorIterator::CHILD_FIRST) as $one) {
                $one->isDir() ? rmdir($one->getPathname()) : unlink($one->getPathname());
            }
            rmdir($work);
        }
        $this->assertSame([], $out['closed']);
        $this->assertSame([self::CSS => true, self::JS => true], $out['first'], 'A vendor file or a doubtful one has a copy');
        $this->assertSame("a { b: url(../../../../../templates/one/assets/css/../images/c.png) }\n", $out['text']['css']);
        $this->assertSame("var a = '//';\n", $out['text']['js']);
        if (PHP_OS_FAMILY !== 'Windows') $this->assertSame([0644, 0755], $out['mode'], 'The web server cannot read a copy');
        $this->assertTrue($out['kept'], 'An unchanged copy is written again');
        $this->assertSame($out['first'], $out['again']);
        $this->assertSame("var a = 2;\n", $out['next']);
        $this->assertSame(1, $out['left'], 'A temporary file is left beside the copies');
        $this->assertSame('', $out['last'], 'A theme deleted since the map was built leaves a warning in the log');
    }
}
