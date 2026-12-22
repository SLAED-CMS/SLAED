<?php

use PHPUnit\Framework\TestCase;

# Checks the module structure: required files, direct access guard, admin part and unique functions; the six locales are held by LanguageValidationTest
class ModuleStructureTest extends TestCase
{
    private static string $basePath;
    private static string $modulesPath;
    private static array $modules = [];

    # Scan the modules once for all checks of the class
    public static function setUpBeforeClass(): void
    {
        self::$basePath = dirname(__DIR__);
        self::$modulesPath = self::$basePath.'/modules';
        self::scanModules();
    }

    # Collects the module directories of modules/ without those of the API probe, which another process adds and removes
    private static function scanModules(): void
    {
        if (!is_dir(self::$modulesPath)) return;

        foreach (scandir(self::$modulesPath) as $module) {
            if ($module === '.' || $module === '..') continue;

            $modulePath = self::$modulesPath.'/'.$module;
            if (is_dir($modulePath) && !isTreeSkipped($modulePath)) {
                self::$modules[$module] = $modulePath;
            }
        }
    }

    # Checks that every module has an index.php
    public function testModulesHaveIndexFile(): void
    {
        $errors = [];

        foreach (self::$modules as $name => $path) {
            if (!file_exists($path.'/index.php')) {
                $errors[] = "modules/$name - отсутствует index.php";
            }
        }

        $this->assertEmpty(
            $errors,
            "Модули без index.php:\n".implode("\n", $errors)
        );
    }

    # Checks that every module index.php guards against direct access with a MODULE_FILE check
    public function testModulesHaveDirectAccessProtection(): void
    {
        $errors = [];

        foreach (self::$modules as $name => $path) {
            $indexFile = $path.'/index.php';
            if (!file_exists($indexFile)) continue;

            $content = file_get_contents($indexFile);

            if (!preg_match('/defined\s*\(\s*[\'"]MODULE_FILE[\'"]\s*\)/', $content)) {
                $errors[] = "modules/$name/index.php - отсутствует проверка MODULE_FILE";
            }
        }

        $this->assertEmpty(
            $errors,
            "Модули без защиты от прямого доступа:\n".implode("\n", $errors)
        );
    }

    # Checks that every module admin directory has an index.php
    public function testModulesAdminStructure(): void
    {
        $errors = [];

        foreach (self::$modules as $name => $path) {
            $adminPath = $path.'/admin';
            if (!is_dir($adminPath)) continue;

            if (!file_exists($adminPath.'/index.php')) {
                $errors[] = "modules/$name/admin - отсутствует index.php";
            }

        }

        $this->assertEmpty(
            $errors,
            "Проблемы в admin структуре:\n".implode("\n", $errors)
        );
    }

    # Checks that modules were found and that there are more than ten of them
    public function testModulesFound(): void
    {
        $this->assertNotEmpty(self::$modules, 'Модули не найдены');
        $this->assertGreaterThan(10, count(self::$modules), 'Найдено слишком мало модулей');
    }

    # Checks that functions in module index.php files are unique, except the module name and the operations two modules share
    public function testModuleFunctionNamesUnique(): void
    {
        $functions = [];
        $duplicates = [];

        $allowedDuplicates = ['view', 'send'];

        foreach (self::$modules as $name => $path) {
            $indexFile = $path.'/index.php';
            if (!file_exists($indexFile)) continue;

            $content = file_get_contents($indexFile);

            preg_match_all('/function\s+([a-zA-Z_]\w*)\s*\(/', $content, $matches);

            foreach ($matches[1] as $funcName) {
                if ($funcName === $name || in_array($funcName, $allowedDuplicates)) continue;

                if (isset($functions[$funcName])) {
                    $duplicates[] = "Функция '$funcName' определена в modules/{$functions[$funcName]} и modules/$name";
                } else {
                    $functions[$funcName] = $name;
                }
            }
        }

        $this->assertEmpty(
            $duplicates,
            "Дублирующиеся функции (не стандартные):\n".implode("\n", $duplicates)
        );
    }
}
