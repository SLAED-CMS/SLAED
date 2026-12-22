<?php

use PHPUnit\Framework\TestCase;

# Checks every INSERT of the code and of the shipped SQL against the table schema: required columns, unknown columns and the number of values
class InsertValidationTest extends TestCase
{
    private static string $base;
    private static array $schema = [];

    # Read the table schema of the installer and the module SQL files once
    public static function setUpBeforeClass(): void
    {
        self::$base = str_replace('\\', '/', dirname(__DIR__));
        $files = [self::$base.'/setup/sql/table.sql', ...(glob(self::$base.'/modules/*/sql/*.sql') ?: [])];
        foreach ($files as $file) self::$schema += self::getTables((string)file_get_contents($file));
    }

    # The columns of every CREATE TABLE and those among them an INSERT must name: NOT NULL without a default, a counter or an expression of their own
    private static function getTables(string $sql): array
    {
        $out = [];
        preg_match_all('/CREATE TABLE `\{prefix\}_(\w+)`\s*\((.*?)\)\s*ENGINE/is', $sql, $hits, PREG_SET_ORDER);
        foreach ($hits as [, $name, $body]) {
            preg_match_all('/^\s*`(\w+)`\s+(.+)$/m', $body, $cols, PREG_SET_ORDER);
            $need = array_filter($cols, static fn(array $v): bool => stripos($v[2], 'NOT NULL') !== false && !preg_match('/\bDEFAULT\b|AUTO_INCREMENT|\bAS \(/i', $v[2]));
            $out[$name] = ['all' => array_column($cols, 1), 'need' => array_column($need, 1)];
        }
        return $out;
    }

    # The text and the line of every INSERT a PHP source builds, its literals joined and each expression between them replaced by the sign §
    private static function getInserts(string $code): array
    {
        $out = [];
        $toks = token_get_all($code);
        foreach ($toks as $pos => $tok) {
            if (!is_array($tok) || !in_array($tok[0], [T_CONSTANT_ENCAPSED_STRING, T_ENCAPSED_AND_WHITESPACE], true)) continue;
            if (!preg_match('/\bINSERT\s+(IGNORE\s+)?INTO\s/i', $tok[1])) continue;
            $sql = '';
            $deep = 0;
            for ($i = $pos; isset($toks[$i]); $i++) {
                [$kind, $text] = is_array($toks[$i]) ? $toks[$i] : [0, $toks[$i]];
                if ($deep === 0 && in_array($text, [';', ',', ')', ']'], true) && $kind === 0) break;
                if ($kind === 0 && in_array($text, ['(', '['], true)) $deep++;
                if ($kind === 0 && in_array($text, [')', ']'], true)) $deep--;
                if ($deep > 0 || in_array($kind, [T_WHITESPACE, T_COMMENT, T_CURLY_OPEN], true) || in_array($text, ['.', '"', '}', ')'], true)) continue;
                if ($kind === T_CONSTANT_ENCAPSED_STRING) $sql .= stripslashes(substr($text, 1, -1));
                elseif ($kind === T_ENCAPSED_AND_WHITESPACE) $sql .= $text;
                elseif (!str_ends_with($sql, '§')) $sql .= '§';
            }
            $out[] = [$tok[2], $sql];
        }
        return $out;
    }

    # The number of values of each row behind VALUES, read past quoted text and nested calls; 0 for a row the code builds from an expression
    private static function getRowSizes(string $sql): array
    {
        $out = [];
        $deep = $num = 0;
        $from = 0;
        for ($i = 0, $len = strlen($sql); $i < $len; $i++) {
            $sign = $sql[$i];
            if ($sign === "'") {
                while (++$i < $len && ($sql[$i] !== "'" || ($sql[$i + 1] ?? '') === "'")) if ($sql[$i] === '\\' || $sql[$i] === "'") $i++;
            } elseif ($sign === '(') {
                if (++$deep === 1) [$num, $from] = [1, $i];
            } elseif ($sign === ')') {
                if (--$deep === 0) $out[] = str_contains(substr($sql, $from, $i - $from), '§') ? 0 : $num;
            } elseif ($sign === ',' && $deep === 1) {
                $num++;
            } elseif ($deep === 0 && !in_array($sign, [',', ' ', "\n"], true)) {
                break;
            }
        }
        return $out;
    }

    # The faults of one INSERT, or null when its table or its columns are known only at run time
    private static function getFaults(string $sql): ?array
    {
        if (!preg_match('/\bINSERT\s+(?:IGNORE\s+)?INTO\s+`?(?:§|\{prefix\})_(\w+)`?\s*(?:\(([^()]*)\)\s*)?(VALUES\s*|SELECT\b)/iu', $sql, $hit, PREG_OFFSET_CAPTURE)) return null;
        $name = $hit[1][0];
        if (!isset(self::$schema[$name])) return ['нет таблицы '.$name];
        $table = self::$schema[$name];
        $list = $hit[2][0];
        if (str_contains($list, '§')) return null;
        $cols = ($list === '') ? $table['all'] : array_map(static fn(string $v): string => trim($v, " \n`"), explode(',', $list));
        $out = [];
        if ($lost = array_diff($table['need'], $cols)) $out[] = $name.': нет обязательных '.implode(', ', $lost);
        if ($odd = array_diff($cols, $table['all'])) $out[] = $name.': нет в таблице '.implode(', ', $odd);
        if (stripos($hit[3][0], 'VALUES') !== 0) return $out;
        foreach (array_unique(self::getRowSizes(substr($sql, $hit[3][1] + strlen($hit[3][0])))) as $num) {
            if ($num > 0 && $num !== count($cols)) $out[] = $name.': значений '.$num.', колонок '.count($cols);
        }
        return $out;
    }

    # Every INSERT of the application and of the shipped rows fits its table
    public function testInsertsFitTheSchema(): void
    {
        $this->assertGreaterThan(30, count(self::$schema), 'Таблицы схемы не найдены');
        $list = [];
        foreach (getTreeFiles(self::$base) as $file) {
            $path = substr(str_replace('\\', '/', $file->getPathname()), strlen(self::$base) + 1);
            if ($file->getExtension() !== 'php' || preg_match('#^(tests|tools|website)/#', $path)) continue;
            foreach (self::getInserts((string)file_get_contents($file->getPathname())) as [$line, $sql]) $list[] = [$path.':'.$line, $sql];
        }
        $rows = (string)file_get_contents(self::$base.'/setup/sql/insert.sql');
        preg_match_all('/^INSERT\s/m', $rows, $hits, PREG_OFFSET_CAPTURE);
        foreach ($hits[0] as [, $from]) $list[] = ['setup/sql/insert.sql:'.(substr_count(substr($rows, 0, $from), "\n") + 1), substr($rows, $from)];
        $read = 0;
        $errors = [];
        foreach ($list as [$place, $sql]) {
            $bad = self::getFaults($sql);
            if ($bad !== null) $read++;
            foreach ($bad ?? [] as $text) $errors[] = $place.' - '.$text;
        }
        $this->assertSame([], $errors, "INSERT не подходит к таблице:\n".implode("\n", $errors));
        $this->assertGreaterThan(40, $read, 'Проверка перестала находить запросы INSERT');
    }

    # The check itself names a lost, an unknown and a surplus column whatever way the statement is written, and passes a list built at run time
    public function testFaultsAreDetected(): void
    {
        self::$schema['probe'] = ['all' => ['id', 'name', 'text'], 'need' => ['name']];
        $code = "<?php\n\$db->getSqlQuery('INSERT INTO '.PREFIX_DB.'_probe (id,'\n    .' text) VALUES (:id, :text)', ['id' => 1]);\n"
            ."\$db->getSqlQuery('INSERT INTO '.PREFIX_DB.'_probe (name, word) VALUES (:name, \\'a, b\\')');\n"
            ."\$db->getSqlQuery('INSERT INTO '.PREFIX_DB.'_probe VALUES (NULL, CONCAT(:a, :b))');\n"
            ."\$db->getSqlQuery('INSERT INTO '.PREFIX_DB.'_probe (name) VALUES (:name)');\n"
            ."\$db->getSqlQuery('INSERT INTO '.PREFIX_DB.'_probe ('.implode(', ', \$keys).') VALUES (1)');\n";
        $have = array_map(static fn(array $v): array => [$v[0], self::getFaults($v[1])], self::getInserts($code));
        unset(self::$schema['probe']);
        $want = [[2, ['probe: нет обязательных name']], [4, ['probe: нет в таблице word']], [5, ['probe: значений 2, колонок 3']], [6, []], [7, null]];
        $this->assertSame($want, $have);
    }
}
