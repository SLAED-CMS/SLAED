<?php

use PHPUnit\Framework\TestCase;

# Validates the language files: sprintf placeholders, translation completeness and presence of every language; their syntax and encoding are held by PhpFileFormatTest
class LanguageValidationTest extends TestCase
{
    private static string $basePath;
    private static array $languages = ['ru', 'en', 'de', 'fr', 'pl', 'uk'];
    private static array $languageFiles = [];
    private static array $constants = [];

    # Scan and parse the language files once for every test of the class
    public static function setUpBeforeClass(): void
    {
        self::$basePath = dirname(__DIR__);
        self::scanLanguageFiles();
        self::parseConstants();
    }

    # Collects the language files of lang/, admin/lang/, setup/lang/ and every module lang/ and admin/lang/ directory for each supported language
    private static function scanLanguageFiles(): void
    {
        $directories = [
            self::$basePath.'/lang',
            self::$basePath.'/admin/lang',
            self::$basePath.'/setup/lang',
        ];

        $modulesDir = self::$basePath.'/modules';
        if (is_dir($modulesDir)) {
            foreach (scandir($modulesDir) as $module) {
                if ($module === '.' || $module === '..') continue;
                foreach (['/lang', '/admin/lang'] as $sub) {
                    $langDir = $modulesDir.'/'.$module.$sub;
                    if (is_dir($langDir)) {
                        $directories[] = $langDir;
                    }
                }
            }
        }

        foreach ($directories as $dir) {
            if (!is_dir($dir)) continue;

            foreach (self::$languages as $lang) {
                $file = $dir.'/'.$lang.'.php';
                if (file_exists($file)) {
                    self::$languageFiles[] = [
                        'path' => $file,
                        'lang' => $lang,
                        'dir' => str_replace(self::$basePath.DIRECTORY_SEPARATOR, '', $dir)
                    ];
                }
            }
        }
    }

    # Parses the define() constants of every language file with value, line and file
    private static function parseConstants(): void
    {
        foreach (self::$languageFiles as $fileInfo) {
            $content = file_get_contents($fileInfo['path']);

            $rule = '/define\s*\(\s*["\']([^"\']+)["\']\s*,\s*(?|\'((?:[^\'\\\\]|\\\\.)*)\'|"((?:[^"\\\\]|\\\\.)*)")\s*\)/s';
            preg_match_all($rule, $content, $matches, PREG_SET_ORDER | PREG_OFFSET_CAPTURE);

            foreach ($matches as $match) {
                $constName = $match[1][0];
                $constValue = $match[2][0];
                $offset = $match[0][1];
                $line = substr_count(substr($content, 0, $offset), "\n") + 1;

                $key = $fileInfo['dir'].'/'.$fileInfo['lang'];

                if (!isset(self::$constants[$key])) {
                    self::$constants[$key] = [];
                }

                self::$constants[$key][$constName] = [
                    'value' => $constValue,
                    'line' => $line,
                    'file' => $fileInfo['path']
                ];
            }
        }
    }

    # Answers the sprintf placeholders of one value as a sorted list per plural form, the forms with the same list once, since the locales have two or three of them
    private static function getValueMarks(string $value): array
    {
        $forms = [];
        foreach (explode('|', str_replace('%%', '', $value)) as $form) {
            preg_match_all('/%(?:\d+\\\\?\$)?[+-]?\d*(?:\.\d+)?[sdfu](?!\p{L})/u', $form, $hits);
            $list = str_replace('\\', '', $hits[0]);
            sort($list);
            $forms[implode(' ', $list)] = true;
        }
        ksort($forms);
        return array_keys($forms);
    }

    # A value carries exactly the placeholders of its Russian original: a lost one drops a word of the page, an added one stops the request with an ArgumentCountError
    public function testSprintfPlaceholders(): void
    {
        $this->assertSame(['%1$s %2$d'], self::getValueMarks('%2\$d of %1$s, 100%% done'));
        $this->assertSame(['%d'], self::getValueMarks('%d day|%d days'));
        $errors = [];
        foreach (self::$constants as $key => $constants) {
            $orig = self::$constants[dirname($key).'/ru'] ?? [];
            foreach ($constants as $name => $info) {
                $file = str_replace(self::$basePath.DIRECTORY_SEPARATOR, '', $info['file']).':'.$info['line'].' '.$name;
                if (preg_match('/% \d+\\\\?\$[sdf]/', $info['value'])) $errors[] = $file.' - пробел после %';
                if (!isset($orig[$name])) continue;
                $want = self::getValueMarks($orig[$name]['value']);
                $have = self::getValueMarks($info['value']);
                if ($want !== $have) $errors[] = $file.' - плейсхолдеры ['.implode('|', $have).'], в ru ['.implode('|', $want).']';
            }
        }
        $this->assertSame([], $errors, "Ошибки в плейсхолдерах sprintf:\n".implode("\n", $errors));
    }

    # Compares the constant sets per directory against Russian (or the first language) as reference and lists at most 20 problems
    public function testTranslationCompleteness(): void
    {
        $errors = [];
        $directories = [];

        foreach (self::$constants as $fileKey => $constants) {
            $parts = explode('/', $fileKey);
            $lang = array_pop($parts);
            $dir = implode('/', $parts);

            if (!isset($directories[$dir])) {
                $directories[$dir] = [];
            }
            $directories[$dir][$lang] = array_keys($constants);
        }

        foreach ($directories as $dir => $langs) {
            if (count($langs) < 2) continue;

            $referenceLang = isset($langs['ru']) ? 'ru' : array_key_first($langs);
            $referenceConstants = $langs[$referenceLang];

            foreach ($langs as $lang => $constants) {
                if ($lang === $referenceLang) continue;

                $missing = array_diff($referenceConstants, $constants);
                $extra = array_diff($constants, $referenceConstants);

                foreach ($missing as $const) $errors[] = $dir.'/'.$lang.".php - отсутствует константа '".$const."' (есть в ".$referenceLang.')';
                foreach ($extra as $const) $errors[] = $dir.'/'.$lang.".php - лишняя константа '".$const."' (нет в ".$referenceLang.')';
            }
        }

        if (count($errors) > 20) {
            $total = count($errors);
            $errors = array_slice($errors, 0, 20);
            $errors[] = '... и ещё '.($total - 20).' проблем';
        }

        $this->assertEmpty(
            $errors,
            "Найдены неполные переводы:\n".implode("\n", $errors)
        );
    }

    # Checks that every language directory holds a file for each supported language and lists at most 20 missing files
    public function testAllLanguagesPresent(): void
    {
        $errors = [];
        $directories = [];

        foreach (self::$languageFiles as $fileInfo) {
            $dir = $fileInfo['dir'];
            if (!isset($directories[$dir])) {
                $directories[$dir] = [];
            }
            $directories[$dir][] = $fileInfo['lang'];
        }

        foreach ($directories as $dir => $presentLangs) {
            $missing = array_diff(self::$languages, $presentLangs);
            foreach ($missing as $lang) {
                $errors[] = sprintf('%s/%s.php - файл отсутствует', $dir, $lang);
            }
        }

        if (count($errors) > 20) {
            $total = count($errors);
            $errors = array_slice($errors, 0, 20);
            $errors[] = '... и ещё '.($total - 20).' отсутствующих файлов';
        }

        $this->assertEmpty(
            $errors,
            "Отсутствуют языковые файлы:\n".implode("\n", $errors)
        );
    }

    # Checks that language files were found
    public function testLanguageFilesFound(): void
    {
        $this->assertNotEmpty(
            self::$languageFiles,
            'Языковые файлы не найдены'
        );
    }

    # _BACK labels the pager, the admin buttons and the document tree, so it has to say back and never ago
    public function testBackMeansBack(): void
    {
        $want = ['de' => 'Zurück', 'en' => 'Back', 'fr' => 'Retour', 'pl' => 'Wstecz', 'ru' => 'Назад', 'uk' => 'Назад'];
        foreach ($want as $lang => $word) {
            $this->assertStringContainsString("define('_BACK','".$word."');", (string)file_get_contents(dirname(__DIR__).'/lang/'.$lang.'.php'), $lang);
        }
    }

    # A de, en, fr or pl value holds no Cyrillic and no trace of UTF-8 read as a single-byte encoding, which a site in that language would print
    public function testNoCyrillicOutsideRuUk(): void
    {
        $errors = [];
        foreach (self::$constants as $fileKey => $constants) {
            if (!in_array(substr($fileKey, strrpos($fileKey, '/') + 1), ['de', 'en', 'fr', 'pl'], true)) continue;
            foreach ($constants as $name => $info) {
                if (preg_match('/\p{Cyrillic}|\x{C3}|\x{D0}|\x{E2}\x{20AC}/u', $info['value'])) {
                    $errors[] = str_replace(self::$basePath.DIRECTORY_SEPARATOR, '', $info['file']).':'.$info['line'].' '.$name;
                }
            }
        }
        $this->assertSame([], $errors, "A value is Russian or broken text instead of the language of its file:\n".implode("\n", $errors));
    }
}
