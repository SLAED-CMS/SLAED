<?php

declare(strict_types=1);

namespace Tests\Unit;

use PHPUnit\Framework\Attributes\Test;
use PHPUnit\Framework\TestCase;

# The texts written beside the code drift from it silently: a translated help page from its Russian source, a document from the functions it names
final class DocsDriftTest extends TestCase
{
    # Calls a document names and SLAED does not define: SQL, the browser, CSS, libraries, PHP of an extension a machine may lack, two names docs/POINTS.md gives as removed
    private const ALIEN = [
        'NOW', 'UNIX_TIMESTAMP', 'FROM_UNIXTIME', 'Number', 'getBoundingClientRect', 'showModal', 'pauseAnimations', 'var', 'eval', 'linter', 'addCommand',
        'insertToolbarItem',
        'imageavif', 'imageflip', 'imagerotate', 'imagecopyresampled', 'idn_to_ascii', 'sodium_crypto_sign_detached', 'opcache_reset', 'dns_get_record',
        'updatePoints', 'addPointsAction',
    ];

    # The locales a help page is translated into from its Russian source
    private const LOCALES = ['en', 'de', 'fr', 'pl', 'uk'];

    # The kind of every line of a help page in order: heading by level, rule, quote, table row by its cells, list item by indent, code, text or blank
    private function getKinds(string $path): array
    {
        $out = [];
        $code = false;
        foreach (explode("\n", str_replace("\r", '', (string)file_get_contents($path))) as $line) {
            if (str_starts_with(ltrim($line), '```')) {
                $code = !$code;
                $out[] = 'fence';
            } elseif ($code) {
                $out[] = 'code';
            } elseif (trim($line) === '') {
                $out[] = 'blank';
            } elseif (preg_match('/^(#{1,4}) /', $line, $hit)) {
                $out[] = 'h'.strlen($hit[1]);
            } elseif (trim($line) === '---') {
                $out[] = 'rule';
            } elseif ($line[0] === '>') {
                $out[] = 'quote';
            } elseif ($line[0] === '|') {
                $out[] = 'row'.substr_count($line, '|');
            } elseif (preg_match('/^(\s*)([*-]|\d+\.) /', $line, $hit)) {
                $out[] = 'item'.strlen($hit[1]).(ctype_digit($hit[2][0]) ? 'n' : '');
            } else {
                $out[] = 'text';
            }
        }
        return $out;
    }

    # The source files of SLAED a document may name a function of, without the libraries and the built site; the themes by name, as a test beside makes a scratch one
    private function getSources(): array
    {
        $root = dirname(__DIR__, 2);
        $out = [];
        $dirs = ['core', 'admin', 'modules', 'blocks', 'public/plugins', 'public/templates/admin', 'public/templates/aurora', 'setup', 'tools', 'tests', 'website'];
        foreach ($dirs as $dir) {
            $walk = new \RecursiveIteratorIterator(new \RecursiveDirectoryIterator($root.'/'.$dir, \FilesystemIterator::SKIP_DOTS));
            foreach ($walk as $file) {
                $path = str_replace('\\', '/', $file->getPathname());
                if (!preg_match('/\.(?:php|js|mjs)$/', $path) || preg_match('#/(?:vendor|node_modules|editors|website/en)/#', $path)) continue;
                $out[] = $path;
            }
        }
        return $out;
    }

    # A help page is translated into every locale or into none: a page with a part of the locales is a translation left behind
    #[Test]
    public function aHelpPageHasEveryTranslationOrNone(): void
    {
        $root = dirname(__DIR__, 2);
        $pages = array_merge(glob($root.'/admin/info/*/ru.md') ?: [], glob($root.'/modules/*/admin/info/ru.md') ?: []);
        $this->assertNotSame([], $pages, 'No help page was found');
        $bad = [];
        foreach ($pages as $page) {
            $miss = array_values(array_filter(self::LOCALES, fn($v) => !is_file(substr($page, 0, -5).$v.'.md')));
            if ($miss !== [] && count($miss) < count(self::LOCALES)) $bad[] = substr(str_replace('\\', '/', $page), strlen($root) + 1).' lacks '.implode(', ', $miss);
        }
        $this->assertSame([], $bad, 'A help page is translated into some locales only');
    }

    # A translated help page follows its Russian source line by line: the same headings, rules, tables, lists and notes in the same order
    #[Test]
    public function aTranslatedHelpPageKeepsTheShapeOfTheRussianOne(): void
    {
        $root = dirname(__DIR__, 2);
        $pages = array_merge(glob($root.'/admin/info/*/ru.md') ?: [], glob($root.'/modules/*/admin/info/ru.md') ?: []);
        $this->assertNotSame([], $pages, 'No help page was found');
        $bad = [];
        foreach ($pages as $page) {
            $ru = $this->getKinds($page);
            foreach (self::LOCALES as $loc) {
                $pair = substr($page, 0, -5).$loc.'.md';
                if (!is_file($pair)) continue;
                $kind = $this->getKinds($pair);
                $name = substr(str_replace('\\', '/', $pair), strlen($root) + 1);
                for ($i = 0; $i < max(count($ru), count($kind)); $i++) {
                    if (($ru[$i] ?? 'end') === ($kind[$i] ?? 'end')) continue;
                    $bad[] = $name.': line '.($i + 1).' is '.($kind[$i] ?? 'end').', the Russian page has '.($ru[$i] ?? 'end');
                    break;
                }
            }
        }
        $this->assertSame([], $bad, 'A translated help page left the shape of its Russian source');
    }

    # What a German page of the documentation site must keep of its English line: the tags in their order, the addresses, and the text of labels, code and samples
    private function getLineKeys(string $line): array
    {
        preg_match_all('#</?[a-z][a-z0-9]*|\s(?:href|id|name|icon|kind|lang|group|theme|folder|src)="[^"]*"#', $line, $tags);
        preg_match_all('#<(ui|code)>.*?</\1>#', (string)preg_replace('#<ui as="[^"]+">#', '<ui>', $line), $kept);
        return [$tags[0], $kept[0]];
    }

    # A German page of the documentation site follows its English page line by line; inside a sample and for the technical keys of the head the line is the same
    #[Test]
    public function aGermanSitePageKeepsTheShapeOfTheEnglishOne(): void
    {
        $root = dirname(__DIR__, 2).'/website/src';
        if (!is_dir($root.'/de/pages')) $this->markTestSkipped('The site has no German pages');
        $bad = [];
        foreach (glob($root.'/pages/*.html') ?: [] as $page) {
            $name = basename($page);
            if (!is_file($root.'/de/pages/'.$name)) {
                $bad[] = $name.': no German page';
                continue;
            }
            $en = explode("\n", str_replace("\r", '', (string)file_get_contents($page)));
            $de = explode("\n", str_replace("\r", '', (string)file_get_contents($root.'/de/pages/'.$name)));
            if (count($en) !== count($de)) {
                $bad[] = $name.': '.count($de).' lines, the English page has '.count($en);
                continue;
            }
            $code = false;
            foreach ($en as $i => $line) {
                $open = $code;
                if (str_contains($line, '<sample')) $code = true;
                if (str_contains($line, '</sample>')) $code = false;
                $same = $open || $code || preg_match('#^(?:icon|robots|type|access|rank):#', $line) === 1;
                if ($same ? $line === $de[$i] : $this->getLineKeys($line) === $this->getLineKeys($de[$i])) continue;
                $bad[] = $name.': line '.($i + 1).' left the English one';
                break;
            }
        }
        $this->assertSame([], $bad, 'A German page of the documentation site left the shape of its English page');
    }

    # The repository link is the same wrong typo in both guides and the shape check passes: the home actions and the installation paragraph each carry one direct link to it
    #[Test]
    public function bothGuidesLinkDirectlyToTheRepository(): void
    {
        $root = dirname(__DIR__, 2).'/website/src';
        $repo = 'https://github.com/SLAED-CMS/SLAED';
        $bad = [];
        foreach (['pages', 'de/pages'] as $dir) {
            $home = (string)file_get_contents($root.'/'.$dir.'/index.html');
            $acts = preg_match('#<div class="sl-hero-acts">(.*?)</div>#s', $home, $hit) ? $hit[1] : '';
            preg_match_all('#href="(https://github\.com/[^"]*)"#', $acts, $links);
            if ($links[1] !== [$repo]) $bad[] = $dir.'/index.html: home actions link to '.($links[1] ? implode(', ', $links[1]) : 'no repository');
            $inst = (string)file_get_contents($root.'/'.$dir.'/installation.html');
            $para = '';
            if (preg_match('#<h2 id="download">.*?</h2>(.*?)<sample#s', $inst, $hit)) {
                preg_match_all('#<p>(.*?)</p>#s', $hit[1], $paras);
                $para = implode("\n", $paras[1]);
            }
            preg_match_all('#href="(https://github\.com/[^"]*)"#', $para, $links);
            if ($links[1] !== [$repo]) $bad[] = $dir.'/installation.html: download paragraph links to '.($links[1] ? implode(', ', $links[1]) : 'no repository');
        }
        $this->assertSame([], $bad, 'A guide does not carry exactly one direct repository link where it promises one');
    }

    # A function a document names as a call exists: defined in the code, a PHP function, or a hook the core calls by its name
    #[Test]
    public function aFunctionNamedInTheDocsExists(): void
    {
        $root = dirname(__DIR__, 2);
        $want = [];
        foreach (glob($root.'/docs/*.md') ?: [] as $doc) {
            preg_match_all('/`(?:[A-Za-z_\\\\]+(?:::|->))?([A-Za-z_][A-Za-z0-9_]*)\(\)`/', (string)file_get_contents($doc), $hits);
            foreach ($hits[1] as $name) $want[$name][basename($doc)] = true;
        }
        $this->assertNotSame([], $want, 'The documents name no function');
        $lost = array_filter(array_keys($want), static fn(string $name): bool => !function_exists($name) && !in_array($name, self::ALIEN, true));
        $files = $this->getSources();
        foreach ($files as $path) {
            if (!$lost) break;
            $code = (string)file_get_contents($path);
            $mask = static fn(string $name): string => '/\bfunction\s+&?'.$name.'\s*\(|\b'.$name.'\s*[:=]\s*(?:async\s+)?function\b|\''.$name.'\'/';
            $lost = array_filter($lost, static fn(string $name): bool => !preg_match($mask($name), $code));
        }
        $bad = array_map(static fn(string $name): string => $name.'() in '.implode(', ', array_keys($want[$name])), array_values($lost));
        $this->assertSame([], $bad, 'A document names a function the code does not have');
    }
}
