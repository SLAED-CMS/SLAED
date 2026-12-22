<?php

use PHPUnit\Framework\TestCase;

# Enforces UTF-8 without BOM and catches mojibake in the text files of the project that are no PHP, which PhpFileFormatTest holds
class TextFileEncodingTest extends TestCase
{
    private static string $basePath;
    private static array $textFiles = [];
    private const EXT = ['html', 'css', 'js', 'mjs', 'md', 'sql', 'json', 'yml', 'xml', 'txt', 'svg', 'neon', 'htaccess'];
    private const SCAN_DIRS = ['.github', 'admin', 'blocks', 'config', 'core', 'docs', 'lang', 'modules', 'public', 'setup', 'tests', 'tools', 'website'];
    private const MOJIBAKE = [
        "\xC3\x83\xC2\x90", "\xC3\x83\xE2\x80\x98", "\xC3\x82\xC2\xA9", "\xC3\x82\xC2\xA7",
        "\xC3\x82\xC2\xAE", "\xC3\x82\xC2\xB7", "\xC3\x82\xC2\xB6", "\xC3\xA2\xE2\x82\xAC",
        "\xC3\xA2\xE2\x80\x9E\xE2\x80\x93", "\xC3\x90", "\xC3\x91",
    ];

    # Collects the files of the root and of the source directories; plugins/ holds the files of other authors
    public static function setUpBeforeClass(): void
    {
        self::$basePath = str_replace('\\', '/', dirname(__DIR__));
        $list = array_filter(glob(self::$basePath.'/{*,.*}', GLOB_BRACE) ?: [], is_file(...));
        foreach (self::SCAN_DIRS as $dir) {
            if (is_dir(self::$basePath.'/'.$dir)) foreach (getTreeFiles(self::$basePath.'/'.$dir) as $file) $list[] = str_replace('\\', '/', $file->getPathname());
        }
        foreach ($list as $path) {
            if (!in_array(strtolower(pathinfo($path, PATHINFO_EXTENSION)), self::EXT, true) || preg_match('#/(vendor|plugins)/#', $path)) continue;
            self::$textFiles[substr($path, strlen(self::$basePath) + 1)] = $path;
        }
    }

    # Text files are UTF-8 without BOM, and the count guards against an empty scan
    public function testTextFilesEncoding(): void
    {
        $this->assertGreaterThan(500, count(self::$textFiles), 'Текстовые файлы не найдены');
        $errors = [];
        foreach (self::$textFiles as $name => $file) {
            $content = (string)file_get_contents($file);
            if (!mb_check_encoding($content, 'UTF-8')) $errors[] = $name.' - некорректная кодировка (не UTF-8)';
            if (str_starts_with($content, "\xEF\xBB\xBF")) $errors[] = $name.' - содержит BOM';
        }
        $this->assertSame([], $errors, "Проблемы с кодировкой:\n".implode("\n", $errors));
    }

    # Text files hold none of the known mojibake fragments
    public function testTextFilesMojibake(): void
    {
        $errors = [];
        foreach (self::$textFiles as $name => $file) {
            $content = (string)file_get_contents($file);
            foreach (self::MOJIBAKE as $frag) {
                if (!str_contains($content, $frag)) continue;
                $errors[] = $name.' - содержит крякозябры';
                break;
            }
        }
        $this->assertSame([], $errors, "Проблемы с крякозябрами:\n".implode("\n", $errors));
    }
}
