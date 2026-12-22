<?php

use PHPUnit\Framework\TestCase;

# Checks the presence and the form of the configuration files; their syntax and encoding are held by PhpFileFormatTest
class ConfigValidationTest extends TestCase
{
    private static string $path;
    private static array $files = [];

    # List the configuration files once for all tests of the class
    public static function setUpBeforeClass(): void
    {
        self::$path = dirname(__DIR__).'/config';
        self::$files = array_map(basename(...), glob(self::$path.'/*.php') ?: []);
    }

    # The two files no site runs without; an installation writes db.php and git ignores it, so the CI leaves this test out by its name
    public function testRequiredConfigFilesExist(): void
    {
        $this->assertSame([], array_diff(['db.php', 'global.php'], self::$files), 'Нет обязательных файлов config/');
    }

    # Checks that db.php declares the connection parameters the core reads
    public function testDbConfigStructure(): void
    {
        if (!in_array('db.php', self::$files, true)) $this->markTestSkipped('config/db.php is written by an installation');
        $code = (string)file_get_contents(self::$path.'/db.php');
        $lost = array_filter(['host', 'name', 'uname', 'prefix'], static fn(string $key): bool => !preg_match('/[\'"]'.$key.'[\'"]\s*=>/', $code));
        $this->assertSame([], $lost, 'В config/db.php нет параметров подключения');
    }

    # Every file is data the core merges by a require, so it answers an array; header.php and chmod.php are the two the merge passes by
    public function testConfigFilesReturnArrays(): void
    {
        $this->assertGreaterThan(20, count(self::$files), 'Файлы config/ не найдены');
        $errors = [];
        foreach (array_diff(self::$files, ['header.php', 'chmod.php']) as $name) {
            if (!is_array((static fn(string $file): mixed => require $file)(self::$path.'/'.$name))) $errors[] = 'config/'.$name.' - файл не возвращает массив';
        }
        $this->assertSame([], $errors, implode("\n", $errors));
    }
}
