<?php

use PHPUnit\Framework\TestCase;

# Validates block files: naming, dangerous calls and presence; their syntax and encoding are held by PhpFileFormatTest
class BlockValidationTest extends TestCase
{
    private static string $basePath;
    private static string $blocksPath;
    private static array $blockFiles = [];

    # Scan the block files once for all checks of the class
    public static function setUpBeforeClass(): void
    {
        self::$basePath = dirname(__DIR__);
        self::$blocksPath = self::$basePath.'/blocks';
        self::scanBlockFiles();
    }

    # Collects the PHP files of the blocks directory
    private static function scanBlockFiles(): void
    {
        if (!is_dir(self::$blocksPath)) return;

        foreach (scandir(self::$blocksPath) as $file) {
            if ($file === '.' || $file === '..') continue;
            if (pathinfo($file, PATHINFO_EXTENSION) === 'php') {
                self::$blockFiles[] = self::$blocksPath.'/'.$file;
            }
        }
    }

    # Checks that block files are named snake_case.php, since the runtime loads the bfile value directly from blocks/
    public function testBlockFilesNaming(): void
    {
        $errors = [];

        foreach (self::$blockFiles as $file) {
            $fileName = basename($file);

            if (!preg_match('/^[a-z][a-z0-9_]*\.php$/', $fileName)) {
                $errors[] = "blocks/$fileName - некорректное именование (должно быть snake_case.php)";
            }
        }

        $this->assertEmpty(
            $errors,
            "Проблемы с именованием блоков:\n".implode("\n", $errors)
        );
    }

    # Checks that blocks contain neither eval() nor shell functions (shell_exec, exec, system, passthru)
    public function testBlocksNoEval(): void
    {
        $errors = [];

        foreach (self::$blockFiles as $file) {
            $content = file_get_contents($file);
            $fileName = basename($file);

            if (preg_match('/\beval\s*\(/', $content)) {
                $errors[] = "blocks/$fileName - содержит eval()";
            }

            if (preg_match('/\b(shell_exec|exec|system|passthru)\s*\(/', $content)) {
                $errors[] = "blocks/$fileName - содержит shell команды";
            }
        }

        $this->assertEmpty(
            $errors,
            "Потенциально опасный код в блоках:\n".implode("\n", $errors)
        );
    }

    # Checks that block files were found and that there are more than five of them
    public function testBlockFilesFound(): void
    {
        $this->assertNotEmpty(self::$blockFiles, 'Файлы блоков не найдены');
        $this->assertGreaterThan(5, count(self::$blockFiles), 'Найдено слишком мало блоков');
    }
}
