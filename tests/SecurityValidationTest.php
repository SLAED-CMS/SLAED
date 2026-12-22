<?php

use PHPUnit\Framework\TestCase;

# Checks the code for unsafe handling of user data, dangerous calls and deprecated legacy APIs
class SecurityValidationTest extends TestCase
{
    private static string $basePath;
    private static array $phpFiles = [];

    # Collect the files once for all checks of the class
    public static function setUpBeforeClass(): void
    {
        self::$basePath = dirname(__DIR__);
        self::scanPhpFiles();
    }

    # Collects the PHP files of the project outside vendor, tests and plugins
    private static function scanPhpFiles(): void
    {
        $iterator = getTreeFiles(self::$basePath);

        foreach ($iterator as $file) {
            if ($file->getExtension() !== 'php') continue;

            $path = $file->getPathname();

            if (preg_match('#[/\\\\](vendor|tests|plugins)[/\\\\]#', $path)) {
                continue;
            }

            self::$phpFiles[] = $path;
        }
    }

    # Checks that no statement of getSqlQuery() or of a bare PDO takes a superglobal, however many lines the call spans
    public function testNoDirectSuperglobalsInSql(): void
    {
        $errors = [];

        foreach (self::$phpFiles as $file) {
            $rel = str_replace(self::$basePath.DIRECTORY_SEPARATOR, '', $file);
            foreach (self::getSqlFaults(file_get_contents($file)) as [$line, $name]) $errors[] = $rel.':'.$line.' - прямое использование $_'.$name.' в SQL запросе';
        }

        $this->assertEmpty(
            $errors,
            "Найдено небезопасное использование суперглобальных переменных в SQL:\n".implode("\n", $errors)
        );
    }

    # Answers the line and the superglobal of every SQL call that names one before its statement ends
    private static function getSqlFaults(string $code): array
    {
        $rule = '/(?:\bgetSqlQuery|->\s*(?:query|exec|prepare))\s*\([^;]*?\$_(GET|POST|REQUEST|COOKIE|SERVER)\b/';
        preg_match_all($rule, $code, $hits, PREG_SET_ORDER | PREG_OFFSET_CAPTURE);
        return array_map(static fn(array $hit): array => [substr_count(substr($code, 0, $hit[0][1]), "\n") + 1, $hit[1][0]], $hits);
    }

    # Checks that the rule itself sees a call of one line, of several lines and of a bare PDO, and passes a bound value
    public function testSuperglobalInSqlIsDetected(): void
    {
        $code = "<?php\n\$db->getSqlQuery('SELECT '.\$_GET['id']);\n\$db->getSqlQuery('SELECT id'\n    .' WHERE id = '.intval(1).\$_COOKIE['id']);\n"
            ."\$pdo->exec(\"DELETE \$_POST[id]\");\n\$db->getSqlQuery('SELECT :id', ['id' => \$id]);\n\$val = \$_GET['id'];\n";
        $this->assertSame([[2, 'GET'], [3, 'COOKIE'], [5, 'POST']], self::getSqlFaults($code));
    }

    # Checks that include/require never takes a superglobal
    public function testNoUserInputInIncludes(): void
    {
        $errors = [];

        foreach (self::$phpFiles as $file) {
            $content = file_get_contents($file);
            $lines = explode("\n", $content);

            foreach ($lines as $lineNum => $line) {
                if (preg_match('/(include|require)(_once)?\s*\(?[^;]*\$_(GET|POST|REQUEST|COOKIE)\s*\[/', $line)) {
                    $errors[] = sprintf(
                        '%s:%d - пользовательские данные в include/require',
                        str_replace(self::$basePath.DIRECTORY_SEPARATOR, '', $file),
                        $lineNum + 1
                    );
                }
            }
        }

        $this->assertEmpty(
            $errors,
            "Найдены потенциальные LFI уязвимости:\n".implode("\n", $errors)
        );
    }

    # Checks that eval() is never called with a variable
    public function testNoEvalWithUserInput(): void
    {
        $errors = [];

        foreach (self::$phpFiles as $file) {
            $content = file_get_contents($file);
            $lines = explode("\n", $content);

            foreach ($lines as $lineNum => $line) {
                if (preg_match('/\beval\s*\(\s*\$/', $line)) {
                    $errors[] = sprintf(
                        '%s:%d - использование eval() с переменной',
                        str_replace(self::$basePath.DIRECTORY_SEPARATOR, '', $file),
                        $lineNum + 1
                    );
                }
            }
        }

        $this->assertEmpty(
            $errors,
            "Найдено небезопасное использование eval():\n".implode("\n", $errors)
        );
    }

    # Checks that shell_exec, exec, system, passthru, popen and proc_open never take a superglobal
    public function testNoShellExecWithUserInput(): void
    {
        $errors = [];

        foreach (self::$phpFiles as $file) {
            $content = file_get_contents($file);
            $lines = explode("\n", $content);

            foreach ($lines as $lineNum => $line) {
                if (preg_match('/\b(shell_exec|exec|system|passthru|popen|proc_open)\s*\([^;]*\$_(GET|POST|REQUEST|COOKIE)\s*\[/', $line)) {
                    $errors[] = sprintf(
                        '%s:%d - пользовательские данные в shell команде',
                        str_replace(self::$basePath.DIRECTORY_SEPARATOR, '', $file),
                        $lineNum + 1
                    );
                }
            }
        }

        $this->assertEmpty(
            $errors,
            "Найдены потенциальные Command Injection уязвимости:\n".implode("\n", $errors)
        );
    }

    # Checks that PHP files were found and that there are more than 50 of them
    public function testPhpFilesFound(): void
    {
        $this->assertNotEmpty(self::$phpFiles, 'PHP файлы не найдены');
        $this->assertGreaterThan(50, count(self::$phpFiles), 'Найдено слишком мало PHP файлов');
    }

    # Checks for deprecated API calls, callbacks and legacy variables in real PHP code, ignoring comments, strings and function declarations
    public function testNoDeprecatedLegacyApis(): void
    {
        $deprecatedCalls = [
            'tpl_eval',
            'tpl_warn',
            'navi_gen',
            'end_chmod',
            'referer',
        ];

        $deprecatedVariables = [
            '$admin_file',
            '$aroute',
        ];
        $callbackConsumers = [
            'preg_replace_callback',
            'preg_replace_callback_array',
            'call_user_func',
            'call_user_func_array',
            'array_map',
            'array_filter',
            'array_reduce',
            'array_walk',
            'array_walk_recursive',
            'usort',
            'uasort',
            'uksort',
        ];

        $errors = [];
        $seen = [];

        foreach (self::$phpFiles as $file) {
            $content = file_get_contents($file);
            $tokens = token_get_all($content);
            $rel = str_replace(self::$basePath.DIRECTORY_SEPARATOR, '', $file);
            $count = count($tokens);

            for ($i = 0; $i < $count; $i++) {
                $token = $tokens[$i];
                if (!is_array($token)) {
                    continue;
                }

                [$id, $text, $line] = $token;

                if ($id === T_STRING && in_array($text, $deprecatedCalls, true)) {
                    $next = $this->nextSignificantToken($tokens, $i, 1);
                    if ($next === null || $next !== '(') {
                        continue;
                    }

                    $prev = $this->nextSignificantToken($tokens, $i, -1);
                    if (is_array($prev) && in_array($prev[0], [T_FUNCTION, T_NEW, T_OBJECT_OPERATOR, T_DOUBLE_COLON], true)) {
                        continue;
                    }

                    $row = sprintf('%s:%d - deprecated function call: %s()', $rel, $line, $text);
                    if (!isset($seen[$row])) {
                        $seen[$row] = true;
                        $errors[] = $row;
                    }
                }

                if ($id === T_VARIABLE && in_array($text, $deprecatedVariables, true)) {
                    $row = sprintf('%s:%d - deprecated variable usage: %s', $rel, $line, $text);
                    if (!isset($seen[$row])) {
                        $seen[$row] = true;
                        $errors[] = $row;
                    }
                }

                if ($id === T_CONSTANT_ENCAPSED_STRING) {
                    $value = $this->unquotePhpString($text);
                    if (!in_array($value, $deprecatedCalls, true)) {
                        continue;
                    }

                    $call = $this->enclosingCallName($tokens, $i);
                    if ($call !== null && in_array($call, $callbackConsumers, true)) {
                        $row = sprintf('%s:%d - deprecated callback usage: %s via %s()', $rel, $line, $value, $call);
                        if (!isset($seen[$row])) {
                            $seen[$row] = true;
                            $errors[] = $row;
                        }
                    }
                }
            }
        }

        $maxErrors = 60;
        if (count($errors) > $maxErrors) {
            $total = count($errors);
            $errors = array_slice($errors, 0, $maxErrors);
            $errors[] = '... и ещё '.($total - $maxErrors).' подобных случаев';
        }

        $this->assertEmpty(
            $errors,
            "Найдены устаревшие API/переменные:\n".implode("\n", $errors)
        );
    }

    # Returns the next (direction 1) or previous (direction -1) significant token skipping whitespace and comments: an array, a string or null
    private function nextSignificantToken(array $tokens, int $index, int $direction)
    {
        $i = $index + $direction;
        $count = count($tokens);

        while ($i >= 0 && $i < $count) {
            $token = $tokens[$i];
            if (is_array($token)) {
                if (in_array($token[0], [T_WHITESPACE, T_COMMENT, T_DOC_COMMENT], true)) {
                    $i += $direction;
                    continue;
                }

                return $token;
            }

            return $token;
        }

        return null;
    }

    # Value of a quoted string token, so a callback named as a string can be matched
    private function unquotePhpString(string $text): string
    {
        if (strlen($text) < 2) {
            return $text;
        }

        $quote = $text[0];
        if (($quote !== "'" && $quote !== '"') || $text[strlen($text) - 1] !== $quote) {
            return $text;
        }

        $body = substr($text, 1, -1);
        if ($quote === "'") {
            return str_replace(["\\'", '\\\\'], ["'", '\\'], $body);
        }

        return stripcslashes($body);
    }

    # Name of the call whose arguments hold the token, so a string is read as a callback only there
    private function enclosingCallName(array $tokens, int $index): ?string
    {
        $depth = 0;

        for ($i = $index - 1; $i >= 0; $i--) {
            $token = $tokens[$i];
            if (is_array($token)) {
                continue;
            }

            if ($token === ')') {
                $depth++;
                continue;
            }

            if ($token !== '(') {
                continue;
            }

            if ($depth > 0) {
                $depth--;
                continue;
            }

            $prev = $this->nextSignificantToken($tokens, $i, -1);
            if (is_array($prev) && $prev[0] === T_STRING) {
                return $prev[1];
            }

            return null;
        }

        return null;
    }
}
