<?php
# Author: Eduard Laas
# 2005 - 2026 SLAED
# License: MIT
# Website: slaed.net

# Builds the documentation site: php website/build.php [en|de] writes every page, the sitemap, robots.txt, security.txt and the search index
# into website/<language>, the folder that goes to the server as it is; English is the source and is built first, another language follows it page by page

const DOC_SRC = __DIR__.'/src';
define('DOC_LANG', $argv[1] ?? 'en');
define('DOC_OUT', __DIR__.'/'.DOC_LANG);
const DOC_THEME = __DIR__.'/../public/templates';
const DOC_ICONS = '/assets/icons.svg?v=@ICONS@';
const DOC_PACE = 220;
const DOC_KINDS = ['tip' => 'Tip', 'info' => 'Note', 'warn' => 'Warning', 'danger' => 'Important'];
const DOC_MARKS = ['tip' => 'lightbulb', 'info' => 'info-circle', 'warn' => 'exclamation-triangle', 'danger' => 'exclamation-octagon'];
const DOC_JSON = JSON_UNESCAPED_SLASHES | JSON_UNESCAPED_UNICODE | JSON_HEX_TAG | JSON_THROW_ON_ERROR;

# Escape a text for an element or an attribute
function getSafeText(string $text): string {
    return htmlspecialchars($text, ENT_QUOTES | ENT_SUBSTITUTE, 'UTF-8');
}

# Return a text of the site in the language of the build: English as it is written, another language from src/<language>/text.php, where a missing text stops the build
function getLangText(string $text): string {
    static $list = null;
    if (DOC_LANG === 'en') return $text;
    $list ??= (require DOC_SRC.'/'.DOC_LANG.'/text.php')['text'];
    return $list[$text] ?? throw new RuntimeException('No '.DOC_LANG.' text for "'.$text.'" in src/'.DOC_LANG.'/text.php');
}

# Map the English labels of the screen to the language of the build: the constants of the system that agree on one translation, the list of text.php before them
function getUiMap(): array {
    static $map = null;
    if ($map !== null) return $map;
    $root = dirname(__DIR__);
    $read = function (string $file): array {
        preg_match_all("#define\('([A-Z0-9_]+)',\s*'((?:[^'\\\\]|\\\\.)*)'\)#", is_file($file) ? (string)file_get_contents($file) : '', $hits);
        return array_combine($hits[1], array_map('stripslashes', $hits[2]));
    };
    $dirs = array_merge([$root.'/lang', $root.'/admin/lang', $root.'/setup/lang'], glob($root.'/modules/*/lang') ?: [], glob($root.'/modules/*/admin/lang') ?: []);
    $all = [];
    foreach ($dirs as $dir) {
        $into = $read($dir.'/'.DOC_LANG.'.php');
        foreach ($read($dir.'/en.php') as $name => $text) {
            if (isset($into[$name])) $all[$text][$into[$name]] = true;
        }
    }
    $map = ['text' => [], 'twin' => []];
    foreach ($all as $text => $list) {
        if (count($list) === 1) $map['text'][$text] = (string)array_key_first($list);
        else $map['twin'][$text] = array_map('strval', array_keys($list));
    }
    $map['text'] = (require DOC_SRC.'/'.DOC_LANG.'/text.php')['ui'] + $map['text'];
    return $map;
}

# Write the labels of the screen of a page source in the language of the build: text.php may decide a label for one page under the key "page|label", the attribute as for one place
function getUiBody(string $body, string $slug): string {
    if (DOC_LANG === 'en') return $body;
    $map = getUiMap()['text'];
    $word = fn (string $item): string => $map[$slug.'|'.trim($item)] ?? $map[trim($item)] ?? trim($item);
    $body = (string)preg_replace('#<ui as="([^"]+)">.*?</ui>#s', '<ui lang>$1</ui>', $body);
    $body = (string)preg_replace_callback('#<ui>(.*?)</ui>#s', fn (array $hit): string => '<ui>'.implode(' › ', array_map($word, explode('›', $hit[1]))).'</ui>', $body);
    return str_replace('<ui lang>', '<ui>', $body);
}

# Name every label of the screen a page quotes that has no single translation: unknown to the system, or translated in two ways, then text.php has to decide
function checkUiList(array $list): array {
    $errs = [];
    if (DOC_LANG === 'en') return $errs;
    $map = getUiMap();
    foreach ($list as $slug => $page) {
        preg_match_all('#<ui>(.*?)</ui>#s', $page['body'], $hits);
        foreach ($hits[1] as $path) {
            foreach (array_map('trim', explode('›', $path)) as $item) {
                if (isset($map['text'][$slug.'|'.$item]) || isset($map['text'][$item])) continue;
                $twin = isset($map['twin'][$item]) ? 'has several translations: '.implode(' | ', $map['twin'][$item]) : 'is no label of the system';
                $errs[] = $page['url'].' label "'.$item.'" '.$twin;
            }
        }
    }
    return array_values(array_unique($errs));
}

# Return the addresses of the headings of the English page in their order: a page of another language takes them, so a link to a section holds in every language
function getHeadIds(string $file): array {
    if (DOC_LANG === 'en') return [];
    if (!is_file(__DIR__.'/en/'.$file)) throw new RuntimeException('Build the English site first: no en/'.$file);
    preg_match_all('#<h[23] id="([^"]+)">#', (string)file_get_contents(__DIR__.'/en/'.$file), $hits);
    return $hits[1];
}

# Bring the files every language shares from the English folder into the folder of another language, its own files of src/<language>/assets in place of them
function setSharedFiles(): void {
    if (DOC_LANG === 'en') return;
    $list = ['favicon.ico' => __DIR__.'/en/favicon.ico', 'favicon.svg' => __DIR__.'/en/favicon.svg', 'apple-touch-icon.png' => __DIR__.'/en/apple-touch-icon.png'];
    foreach ([__DIR__.'/en/assets', DOC_SRC.'/'.DOC_LANG.'/assets'] as $base) {
        if (!is_dir($base)) continue;
        $walk = new RecursiveIteratorIterator(new RecursiveDirectoryIterator($base, FilesystemIterator::SKIP_DOTS));
        foreach ($walk as $item) $list['assets/'.str_replace('\\', '/', $walk->getSubPathname())] = $item->getPathname();
    }
    unset($list['assets/icons.svg']);
    foreach ($list as $name => $file) {
        $goal = DOC_OUT.'/'.$name;
        if (!is_dir(dirname($goal))) mkdir(dirname($goal), 0777, true);
        if (!is_file($goal) || md5_file($goal) !== md5_file($file)) copy($file, $goal);
    }
}

# Return the markup of one icon of the sprite
function getIconHtml(string $name): string {
    return '<svg class="sl-icon" aria-hidden="true"><use href="'.DOC_ICONS.'#i-'.getSafeText($name).'"></use></svg>';
}

# Return a short hash of a file, the version that makes a browser fetch it again after a change
function getFileHash(string $file): string {
    return substr((string)md5_file($file), 0, 8);
}

# Return the start script of every page in one line: the saved scheme and the season of the band
function getBootText(): string {
    $text = (string)file_get_contents(DOC_SRC.'/boot.js');
    $text = (string)preg_replace('#/\*.*?\*/#s', '', $text);
    return trim((string)preg_replace('#\s*\n\s*#', ' ', $text));
}

# Read when git first and last committed every page source and every template of the themes; a file changed since then keeps its own time
function getDateList(): array {
    $out = [];
    $time = 0;
    $root = dirname(__DIR__);
    $read = fn (string $task): array => explode("\n", trim((string)shell_exec('git -C '.escapeshellarg($root).' '.$task.' -- website/src public/templates')));
    foreach ($read('log --format=@%ct --name-only --no-renames') as $line) {
        if (str_starts_with($line, '@')) $time = (int)substr($line, 1);
        elseif ($line !== '') $out[$line] = ['last' => $out[$line]['last'] ?? $time, 'first' => $time];
    }
    foreach ($read('status --porcelain --untracked-files=all') as $line) {
        $name = (string)preg_replace('#^\s*\S+\s+#', '', $line);
        if ($name === '' || !is_file($root.'/'.$name)) continue;
        $out[$name] = ['last' => time(), 'first' => $out[$name]['first'] ?? time()];
    }
    return $out;
}

# Return the dates of one file of the project, its own time when git knows nothing of it
function getFileDate(string $name, array $dates): array {
    $time = (int)filemtime(dirname(__DIR__).'/'.$name);
    return $dates[$name] ?? ['last' => $time, 'first' => $time];
}

# Read a page source: the front matter of its leading comment and the body below it
function getPageSource(string $slug, array $dates): array {
    $dir = DOC_LANG === 'en' ? 'pages' : DOC_LANG.'/pages';
    $file = DOC_SRC.'/'.$dir.'/'.$slug.'.html';
    if (!is_file($file)) throw new RuntimeException('No page source '.$file);
    $text = str_replace("\r\n", "\n", (string)file_get_contents($file));
    if (!preg_match('#^<!--\n(.*?)\n-->\n#s', $text, $hit)) throw new RuntimeException('No front matter in '.$file);
    $date = getFileDate('website/src/'.$dir.'/'.$slug.'.html', $dates);
    $page = ['slug' => $slug, 'time' => $date['last'], 'born' => $date['first'], 'body' => substr($text, strlen($hit[0]))];
    foreach (explode("\n", $hit[1]) as $line) {
        if (preg_match('#^([a-z]+):\s*(.*)$#', $line, $part)) $page[$part[1]] = trim($part[2]);
    }
    foreach (['title', 'description'] as $key) {
        if (($page[$key] ?? '') === '') throw new RuntimeException('No '.$key.' in '.$file);
    }
    return $page;
}

# Return the pages of a navigation group in their order, through its parts when it has them
function getGroupPages(array $group): array {
    return $group['pages'] ?? array_merge(...array_values($group['parts']));
}

# Collect every page in the order of the navigation, with its group, its address and its file
function getPageList(array $site, array $dates): array {
    $list = [];
    $more = array_map(fn (string $slug): array => ['slug' => $slug, 'group' => '', 'social' => $site['social']], $site['extra']);
    foreach ($site['groups'] as $group) {
        foreach (getGroupPages($group) as $slug) $more[] = ['slug' => $slug, 'group' => $group['title'], 'social' => $group['social']];
    }
    foreach ($more as $item) {
        $page = getPageSource($item['slug'], $dates);
        $page['group'] = $item['group'];
        $page['area'] = $item['group'] !== '' ? getLangText($item['group']) : '';
        $page['social'] = $item['slug'] === 'index' ? $site['social'] : $item['social'];
        $page['kind'] = $item['slug'] === 'index' ? 'home' : ($item['slug'] === '404' ? 'lost' : 'doc');
        $page['url'] = $item['slug'] === 'index' ? '/' : '/'.$item['slug'].'.html';
        $page['file'] = $item['slug'].'.html';
        $page['nav'] ??= $page['title'];
        $page['robots'] ??= '';
        $list[$item['slug']] = $page;
    }
    return $list;
}

# Turn a heading into the address of its section
function getSlugText(string $text): string {
    $slug = strtolower(trim((string)preg_replace('#[^A-Za-z0-9]+#', '-', $text), '-'));
    return $slug !== '' ? $slug : 'part';
}

# Return the markup of a path through the menus of the panel: every label framed, a chevron between them
function getPathHtml(string $text): string {
    $list = array_map(fn (string $item): string => '<span>'.trim($item).'</span>', explode('›', $text));
    return '<span class="sl-ui">'.implode(getIconHtml('chevron-right'), $list).'</span>';
}

# Return the markup of a note: tip, info, warning or danger, with its title and text
function getNoteHtml(string $text, string $kind, string $title): string {
    if (!isset(DOC_KINDS[$kind])) throw new RuntimeException('Unknown note kind '.$kind);
    $text = preg_match('#^<(?:p|ul|ol|div|pre)\b#', $text) ? $text : '<p>'.$text.'</p>';
    $head = '<p class="sl-note-title">'.getSafeText($title !== '' ? $title : getLangText(DOC_KINDS[$kind])).'</p>';
    return '<div class="sl-note" data-kind="'.$kind.'">'.getIconHtml(DOC_MARKS[$kind]).'<div class="sl-note-body">'.$head.$text.'</div></div>';
}

# Return the markup of a card, its icon, title and arrow in one row: an internal page fills what the source leaves out
function getCardHtml(string $url, string $icon, string $title, string $text, array $list, string $rel = ''): string {
    $page = [];
    foreach ($list as $item) {
        if ($item['url'] === strtok($url, '#')) $page = $item;
    }
    if ($page === [] && ($title === '' || $text === '')) throw new RuntimeException('A card needs a title and a text for '.$url);
    $icon = $icon !== '' ? $icon : ($page['icon'] ?? 'file-earmark-text');
    $title = $title !== '' ? $title : getSafeText($page['nav']);
    $text = trim($text) !== '' ? trim($text) : getSafeText($page['summary'] ?? $page['description']);
    $go = $rel === 'prev' ? 'arrow-left' : 'arrow-right';
    $html = '<span class="sl-card-icon">'.getIconHtml($icon).'</span><span class="sl-card-title">'.$title.'</span>';
    $html .= '<span class="sl-card-go">'.getIconHtml($go).'</span><span class="sl-card-text">'.$text.'</span>';
    $attr = $rel !== '' ? ' rel="'.$rel.'"' : '';
    return '<a class="sl-card" href="'.getSafeText($url).'"'.$attr.'>'.$html.'</a>';
}

# Return the links to the pages of a group that have no card on the page with the tag
function getRestHtml(string $title, string $body, array $list, array $site): string {
    $group = array_column($site['groups'], null, 'title')[$title] ?? throw new RuntimeException('Unknown group '.$title);
    $html = '';
    foreach (getGroupPages($group) as $slug) {
        $url = $list[$slug]['url'];
        if ($url !== '/' && !str_contains($body, '<card href="'.$url.'"')) $html .= '<li><a href="'.$url.'">'.getSafeText($list[$slug]['nav']).'</a></li>';
    }
    $more = getSafeText(getLangText('More pages'));
    return '<ul class="sl-quick" aria-label="'.$more.': '.getSafeText(getLangText($title)).'"><li>'.$more.':</li>'.$html.'</ul>';
}

# Return the markup of a code sample: its language, a copy button and the escaped code
function getSampleHtml(string $code, string $lang): string {
    [$done, $name] = [getSafeText(getLangText('Copied')), getSafeText(getLangText('Copy'))];
    $copy = '<button class="sl-copy" type="button" data-done="'.$done.'">'.getIconHtml('clipboard').'<span>'.$name.'</span></button>';
    $bar = '<div class="sl-code-bar"><span>'.getSafeText($lang !== '' ? $lang : 'text').'</span>'.$copy.'</div>';
    return '<div class="sl-code">'.$bar.'<pre tabindex="0"><code>'.getSafeText(rtrim($code)).'</code></pre></div>';
}

# Return the markup of a screenshot: its day and its night picture at half their size, each a link to the file, and the caption; one without a night file shows in both schemes
function getShotHtml(string $name, string $alt, string $text): string {
    $base = '/assets/img/shots/'.$name;
    $pair = is_file(DOC_OUT.$base.'-night.webp');
    $body = '';
    foreach ($pair ? ['', '-night'] : [''] as $tail) {
        $file = DOC_OUT.$base.$tail.'.webp';
        [$width, $height] = is_file($file) ? getimagesize($file) : [0, 0];
        $url = $base.$tail.'.webp'.(is_file($file) ? '?v='.getFileHash($file) : '');
        $size = ' width="'.intdiv($width, 2).'" height="'.intdiv($height, 2).'"';
        $class = $pair ? ' class="'.($tail === '' ? 'sl-day' : 'sl-night').'"' : '';
        $body .= '<a'.$class.' href="'.$url.'"><img src="'.$url.'"'.$size.' alt="'.getSafeText($alt).'" loading="lazy"></a>';
    }
    return '<figure class="sl-shot">'.$body.'<figcaption>'.$text.'</figcaption></figure>';
}

# Turn the short tags of a page source into the markup of the site: samples, icons, menu paths, screenshots, notes, cards and tables
function getBodyHtml(string $body, array $list, array $site): string {
    $keep = [];
    $body = (string)preg_replace_callback('#<rest group="([^"]+)">#', fn (array $hit): string => getRestHtml($hit[1], $body, $list, $site), $body);
    $body = (string)preg_replace_callback('#<sample(?: lang="([a-z0-9+-]*)")?>\n?(.*?)\n?</sample>#s', function (array $hit) use (&$keep): string {
        $keep[] = getSampleHtml($hit[2], $hit[1]);
        return "\x01".(count($keep) - 1)."\x01";
    }, $body);
    $body = (string)preg_replace_callback('#<ico ([a-z0-9-]+)>#', fn (array $hit): string => getIconHtml($hit[1]), $body);
    $body = (string)preg_replace_callback('#<ui>(.*?)</ui>#s', fn (array $hit): string => getPathHtml($hit[1]), $body);
    $body = (string)preg_replace_callback('#<shot name="([a-z0-9-]+)" alt="([^"]+)">(.*?)</shot>#s', fn (array $hit): string => getShotHtml($hit[1], $hit[2], $hit[3]), $body);
    $body = (string)preg_replace_callback('#<note(?: kind="([a-z]+)")?(?: title="([^"]*)")?>\s*(.*?)\s*</note>#s', function (array $hit): string {
        return getNoteHtml($hit[3], $hit[1] !== '' ? $hit[1] : 'info', $hit[2]);
    }, $body);
    $body = (string)preg_replace_callback('#<card href="([^"]+)"(?: icon="([a-z0-9-]+)")?(?: title="([^"]*)")?>(.*?)</card>#s', function (array $hit) use ($list): string {
        return getCardHtml($hit[1], $hit[2], $hit[3], $hit[4], $list);
    }, $body);
    $body = str_replace(['<cards>', '</cards>', '<table>', '</table>'], ['<div class="sl-cards">', '</div>', '<div class="sl-table"><table>', '</table></div>'], $body);
    $body = (string)preg_replace('#<td><code>([^\s<]*-[^\s<]*)</code>#', '<td><code class="sl-name">$1</code>', $body);
    return (string)preg_replace_callback("#\x01(\\d+)\x01#", fn (array $hit): string => $keep[(int)$hit[1]], $body);
}

# Read what one template asks of its data by the grammar of core/classes/template.php: the keys it reads, the keys it prints raw and the templates it uses
function getTemplateKeys(string $code): array {
    $code = (string)preg_replace('/\{\#.*?\#\}/s', '', $code);
    $path = '[_a-z][_a-z0-9]*(?:\.[_a-z][_a-z0-9]*)*';
    $find = '/\{\{\{\s*('.$path.')\s*\}\}\}|(?<!\{)\{\{\s*('.$path.')\s*\}\}(?!\})|\{%\s*(?:if|elseif)\s+(.+?)\s*%\}|\{%\s*for\s+([_a-z][_a-z0-9]*)\s+in\s+('.$path.')\s*%\}'
        .'|\{%\s*(?:extends|include|component)\s+\'([a-z0-9\/.-]+)\'(?:\s+with\s+([_a-z][_a-z0-9]*))?\s*%\}/';
    $test = '/^(?:!|not\s+)?'.$path.'(?:\s+(?:and|or)\s+(?:!|not\s+)?'.$path.')*$/';
    preg_match_all($find, $code, $hits, PREG_SET_ORDER | PREG_UNMATCHED_AS_NULL);
    $loop = [];
    $out = ['keys' => [], 'raw' => [], 'uses' => []];
    $real = function (string $key) use (&$loop): string {
        $bits = explode('.', $key);
        $bits[0] = $loop[$bits[0]] ?? $bits[0];
        return implode('.', $bits);
    };
    foreach ($hits as $hit) {
        if ($hit[1] !== null) $out['raw'][] = $real($hit[1]);
        elseif ($hit[2] !== null) $out['keys'][] = $real($hit[2]);
        elseif ($hit[3] !== null && preg_match($test, $hit[3])) {
            foreach (preg_split('/\s+(?:and|or)\s+/', $hit[3]) ?: [] as $one) $out['keys'][] = $real((string)preg_replace('/^(?:!|not\s+)/', '', $one));
        } elseif ($hit[4] !== null) {
            $loop[$hit[4]] = $real($hit[5]).'[]';
            $out['keys'][] = $loop[$hit[4]];
        } elseif ($hit[6] !== null) {
            $name = (str_contains($hit[6], '/') || str_ends_with($hit[6], '.html')) ? $hit[6] : 'partials/'.$hit[6].'.html';
            if (preg_match('#^(?:partials|fragments|layouts)/[a-z0-9-]+(?:/[a-z0-9-]+)*\.html$#', $name)) $out['uses'][] = $name;
            if ($hit[7] !== null) $out['keys'][] = $real($hit[7]);
        }
    }
    $all = array_unique([...$out['keys'], ...$out['raw']]);
    $long = fn (string $key): bool => array_filter($all, fn (string $one): bool => str_starts_with($one, $key.'.') || str_starts_with($one, $key.'[]')) !== [];
    $keys = array_unique(array_filter($out['keys'], fn (string $key): bool => !in_array($key, $out['raw'], true) && !$long($key)));
    $raw = array_unique(array_filter($out['raw'], fn (string $key): bool => !$long($key)));
    sort($keys);
    sort($raw);
    return ['keys' => $keys, 'raw' => $raw, 'uses' => array_values(array_unique($out['uses']))];
}

# The masks of .gitattributes that keep a template of a theme out of the release, so the reference lists only what ships
function getIgnoreList(): array {
    $out = [];
    foreach (file(__DIR__.'/../.gitattributes', FILE_IGNORE_NEW_LINES) ?: [] as $line) {
        if (preg_match('#^/(public/templates/\S+)\s+export-ignore\s*$#', $line, $hit)) $out[] = $hit[1];
    }
    return $out;
}

# Turn every tag <templates theme="aurora" folder="partials"> of a page source into the table of that folder, read from the theme at each build
function getTemplateFill(string $body, array $dates): array {
    $out = ['tags' => [], 'parts' => [], 'time' => 0];
    $skip = getIgnoreList();
    preg_match_all('#<templates theme="([a-z0-9-]+)" folder="(layouts|pages|partials|fragments|sections)">#', $body, $hits, PREG_SET_ORDER);
    foreach ($hits as $hit) {
        $base = DOC_THEME.'/'.$hit[1].'/';
        $walk = new RecursiveIteratorIterator(new RecursiveDirectoryIterator($base.$hit[2], FilesystemIterator::SKIP_DOTS));
        $files = [];
        foreach ($walk as $item) {
            $name = $hit[2].'/'.str_replace('\\', '/', $walk->getSubPathname());
            if ($item->getExtension() !== 'html') continue;
            foreach ($skip as $mask) if (fnmatch($mask, 'public/templates/'.$hit[1].'/'.$name, FNM_PATHNAME)) continue 2;
            $files[] = $name;
        }
        sort($files);
        if ($files === []) throw new RuntimeException('No templates in '.$base.$hit[2]);
        $rows = [];
        foreach ($files as $name) {
            $info = getTemplateKeys((string)file_get_contents($base.$name));
            $id = str_replace('/', '-', substr($name, 0, -5));
            $cell = ['<code>'.getSafeText($name).'</code>'];
            $text = [];
            foreach (['keys' => 'Keys', 'raw' => 'Printed raw', 'uses' => 'Uses'] as $key => $word) {
                if ($info[$key] === []) continue;
                $label = getLangText($word);
                $cell[] = '<b>'.$label.'</b> '.implode(' ', array_map(fn (string $val): string => '<code>'.getSafeText($val).'</code>', $info[$key]));
                $text[] = $label.': '.implode(', ', $info[$key]).'.';
            }
            $rows[] = '<tr id="'.$id.'"><td>'.implode('<br>', $cell).'</td></tr>';
            $out['parts'][] = ['h' => $name, 'a' => $id, 'x' => implode(' ', $text)];
            $out['time'] = max($out['time'], getFileDate('public/templates/'.$hit[1].'/'.$name, $dates)['last']);
        }
        $out['tags'][$hit[0]] = '<div class="sl-table" data-name="'.$hit[2]."\"><table>\n<tbody>\n".implode("\n", $rows)."\n</tbody></table></div>";
    }
    return $out;
}

# Give every heading of the second and third level an address and a link to it, and collect the contents of the page
function getHeadList(string $body, array $ids = []): array {
    $toc = [];
    $seen = [];
    $at = 0;
    $body = (string)preg_replace_callback('#<h([23])(?: id="([^"]+)")?>(.*?)</h\1>#s', function (array $hit) use (&$toc, &$seen, &$at, $ids): string {
        $label = getPlainText($hit[3]);
        $base = $ids[$at++] ?? ($hit[2] !== '' ? $hit[2] : getSlugText($label));
        $id = $base;
        for ($num = 2; isset($seen[$id]); $num++) $id = $base.'-'.$num;
        $seen[$id] = true;
        if ($hit[1] === '2') $toc[] = ['id' => $id, 'label' => $label, 'subs' => []];
        elseif ($toc !== []) $toc[count($toc) - 1]['subs'][] = ['id' => $id, 'label' => $label];
        $link = '<a class="sl-anchor" href="#'.$id.'" aria-label="'.getSafeText(getLangText('Link to this section')).'">'.getIconHtml('link-45deg').'</a>';
        return '<h'.$hit[1].' id="'.$id.'"><span>'.$hit[3].'</span>'.$link.'</h'.$hit[1].'>';
    }, $body);
    if ($ids !== [] && $at !== count($ids)) throw new RuntimeException('The page has '.$at.' headings, its English page has '.count($ids));
    return ['body' => $body, 'toc' => $toc];
}

# Name every table after its section, the next ones of one section with a number; the script turns a table wider than the page into a region the keyboard scrolls
function getTableHtml(string $body, string $name): string {
    $num = 0;
    return (string)preg_replace_callback('#<h[23] id="[^"]+">(.*?)</h[23]>|<div class="sl-table">#s', function (array $hit) use (&$name, &$num): string {
        if (!isset($hit[1])) return '<div class="sl-table" data-name="'.getSafeText($name.(++$num > 1 ? ', '.$num : '')).'">';
        $name = getPlainText($hit[1]);
        $num = 0;
        return $hit[0];
    }, $body);
}

# Return the readable text of a piece of markup, without tags and with single spaces
function getPlainText(string $html): string {
    $text = (string)preg_replace('#<(svg|script|style)\b.*?</\1>#s', ' ', $html);
    $text = (string)preg_replace('#</?(?:p|li|h[1-6]|div|td|th|tr|pre|dt|dd|ul|ol|table|figcaption|br)\b[^>]*>#i', ' ', $text);
    $text = html_entity_decode(strip_tags($text), ENT_QUOTES | ENT_HTML5, 'UTF-8');
    return trim((string)preg_replace('#\s+#u', ' ', $text));
}

# Split the body of a page for the search index: the text before the first heading, then every section with its heading, its address and its text
function getPartList(string $body, int $num): array {
    $list = [];
    $bits = preg_split('#(<h[23] id="[^"]+">.*?</h[23]>)#s', $body, -1, PREG_SPLIT_DELIM_CAPTURE) ?: [''];
    for ($key = 1; $key < count($bits); $key += 2) {
        preg_match('#<h[23] id="([^"]+)">(.*?)</h[23]>#s', $bits[$key], $hit);
        $list[] = ['p' => $num, 'h' => getPlainText($hit[2]), 'a' => $hit[1], 'x' => getPlainText($bits[$key + 1] ?? '')];
    }
    return ['intro' => getPlainText($bits[0]), 'parts' => $list];
}

# Return the navigation: every group with its parts and their pages, the open page marked
function getNavList(array $site, array $list, string $slug): array {
    $nav = [];
    foreach ($site['groups'] as $group) {
        $parts = [];
        foreach ($group['parts'] ?? ['' => $group['pages']] as $title => $pages) {
            $items = array_map(fn (string $item): array => ['url' => $list[$item]['url'], 'label' => $list[$item]['nav'], 'here' => $item === $slug], $pages);
            $parts[] = ['title' => $title !== '' ? getLangText((string)$title) : '', 'items' => $items];
        }
        $nav[] = ['title' => getLangText($group['title']), 'icon' => $group['icon'], 'parts' => $parts];
    }
    return $nav;
}

# Return the columns of the footer: a page under its name in the menu, an outside link as it is written
function getFootList(array $site, array $list): array {
    $foot = [];
    foreach ($site['foot'] as $group) {
        $links = array_map(fn (string|array $item): array => is_array($item) ? $item : ['url' => $list[$item]['url'], 'label' => $list[$item]['nav']], $group['links']);
        $foot[] = ['title' => getLangText($group['title']), 'links' => $links];
    }
    return $foot;
}

# Return the breadcrumbs of a page: the home, the group led by its first page, the page itself
function getCrumbList(array $site, array $list, array $page): array {
    $crumbs = [['url' => '/', 'label' => getLangText('Docs')]];
    foreach ($site['groups'] as $group) {
        $first = getGroupPages($group)[0];
        if ($group['title'] === $page['group'] && $first !== 'index') $crumbs[] = ['url' => $list[$first]['url'], 'label' => getLangText($group['title'])];
    }
    $crumbs[] = ['url' => '', 'label' => $page['nav']];
    return $crumbs;
}

# Return the structured data of a page: the article or the profile and its breadcrumbs, the site and the software on the home page
function getJsonData(array $site, array $page): array {
    $org = ['@type' => 'Organization', 'name' => 'SLAED', 'url' => 'https://slaed.net/', 'logo' => $site['base'].'/assets/img/mark.svg'];
    $soft = ['@type' => 'SoftwareApplication', 'name' => 'SLAED CMS', 'applicationCategory' => 'WebApplication', 'operatingSystem' => 'Any'];
    $soft += ['softwareVersion' => $site['version'], 'license' => 'https://opensource.org/licenses/MIT', 'url' => 'https://slaed.net/'];
    $data = [];
    if ($page['kind'] === 'home') {
        $data[] = ['@context' => 'https://schema.org', '@type' => 'WebSite', 'name' => $site['name'], 'url' => $site['base'].'/', 'inLanguage' => DOC_LANG, 'publisher' => $org];
        $offer = ['@type' => 'Offer', 'price' => '0', 'priceCurrency' => 'USD'];
        $need = getLangText('PHP 8.4 or newer, MySQL 8.0.16 or newer or MariaDB 10.5.2 or newer');
        $data[] = ['@context' => 'https://schema.org'] + $soft + ['downloadUrl' => $site['zip'], 'offers' => $offer, 'softwareRequirements' => $need, 'author' => $org];
    } elseif ($page['kind'] === 'doc' && $page['robots'] === '') {
        $part = ['@type' => 'WebSite', 'name' => $site['name'], 'url' => $site['base'].'/'];
        $born = date('Y-m-d', $page['born']);
        $last = date('Y-m-d', $page['time']);
        $base = ['description' => $page['description'], 'url' => $page['canonical'], 'inLanguage' => DOC_LANG, 'isPartOf' => $part, 'dateModified' => $last];
        if (($page['type'] ?? '') === 'person') {
            $who = ['@type' => 'Person', 'name' => $page['title'], 'url' => $page['canonical'], 'description' => $page['summary'], 'affiliation' => $org];
            $data[] = ['@context' => 'https://schema.org', '@type' => 'ProfilePage', 'name' => $page['title'], 'dateCreated' => $born, 'mainEntity' => $who] + $base;
        } else {
            $data[] = ['@context' => 'https://schema.org', '@type' => 'TechArticle', 'headline' => $page['title'], 'image' => $site['base'].$page['social']] + $base
                + ['datePublished' => $born, 'author' => $org, 'publisher' => $org, 'about' => $soft];
        }
        $items = [];
        foreach ($page['crumbs'] as $num => $item) {
            $items[] = ['@type' => 'ListItem', 'position' => $num + 1, 'name' => $item['label']] + ($item['url'] !== '' ? ['item' => $site['base'].$item['url']] : []);
        }
        $data[] = ['@context' => 'https://schema.org', '@type' => 'BreadcrumbList', 'itemListElement' => $items];
    }
    return array_map(fn (array $item): string => json_encode($item, DOC_JSON), $data);
}

# Render one page through the layout and return its markup
function getLayoutHtml(array $site, array $page): string {
    ob_start();
    include DOC_SRC.'/layout.php';
    return (string)ob_get_clean();
}

# Write the search index the site reads on the first search and return its address with a version
function setSearchIndex(array $site, array $list): string {
    $pages = [];
    $parts = [];
    $nums = [];
    foreach ($list as $slug => $page) {
        if ($page['robots'] !== '') continue;
        $nums[$slug] = count($pages);
        $text = getPartList($page['body'], $nums[$slug]);
        $pages[] = ['t' => $page['title'], 'u' => $page['url'], 'g' => $page['area'] !== '' ? $page['area'] : getLangText('Docs'), 'd' => $page['description']]
            + ['k' => trim($page['nav'].' '.($page['keys'] ?? '')), 'x' => trim(getPlainText($page['lead']).' '.$text['intro'])] + (isset($page['rank']) ? ['r' => 1] : []);
        if ($page['kind'] !== 'home') array_push($parts, ...$text['parts']);
        foreach ($page['more'] as $part) $parts[] = ['p' => $nums[$slug]] + $part;
    }
    $top = array_values(array_filter(array_map(fn (string $slug): int => $nums[$slug] ?? -1, $site['top']), fn (int $num): bool => $num >= 0));
    $json = json_encode(['pages' => $pages, 'parts' => $parts, 'top' => $top], DOC_JSON);
    file_put_contents(DOC_OUT.'/search.json', $json);
    return '/search.json?v='.substr(md5($json), 0, 8);
}

# Write the icon sprite with only the icons the pages and the script use, and return its version
function setIconSprite(array $pages): string {
    $text = (string)file_get_contents(DOC_SRC.'/icons.svg');
    preg_match_all('#<symbol id="i-([a-z0-9-]+)".*?</symbol>#s', $text, $hits, PREG_SET_ORDER);
    $have = [];
    foreach ($hits as $hit) $have[$hit[1]] = $hit[0];
    preg_match_all('#(?:\#i-|icon: \')([a-z0-9-]+)#', implode('', $pages).file_get_contents(DOC_OUT.'/assets/site.js'), $hits);
    $used = array_unique($hits[1]);
    $miss = array_diff($used, array_keys($have));
    if ($miss !== []) throw new RuntimeException('No icon '.implode(', ', $miss).' in src/icons.svg');
    $keep = array_intersect_key($have, array_flip($used));
    ksort($keep);
    $note = '<!-- Bootstrap Icons 1.11.3, MIT License, https://icons.getbootstrap.com -->';
    $svg = '<svg xmlns="http://www.w3.org/2000/svg">'."\n".$note."\n".implode("\n", $keep)."\n</svg>\n";
    file_put_contents(DOC_OUT.'/assets/icons.svg', $svg);
    return substr(md5($svg), 0, 8);
}

# Write the sitemap of every page search engines may index
function setSiteMap(array $list): void {
    $rows = [];
    foreach ($list as $page) {
        if ($page['robots'] === '') $rows[] = '  <url><loc>'.getSafeText($page['canonical']).'</loc><lastmod>'.date('Y-m-d', $page['time']).'</lastmod></url>';
    }
    $head = '<?xml version="1.0" encoding="UTF-8"?>'."\n".'<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">'."\n";
    file_put_contents(DOC_OUT.'/sitemap.xml', $head.implode("\n", $rows)."\n</urlset>\n");
}

# Write robots.txt: every page is open to crawlers and the sitemap is named
function setRobotsFile(array $site): void {
    file_put_contents(DOC_OUT.'/robots.txt', "User-agent: *\nAllow: /\n\nSitemap: ".$site['base']."/sitemap.xml\n");
}

# Write security.txt (RFC 9116): where to report a vulnerability, the policy, and an expiry a year after the build
function setSecurityFile(array $site): void {
    $lines = array_map(fn (string $item): string => 'Contact: '.$item, $site['report']);
    array_push($lines, 'Expires: '.gmdate('Y-m-d', strtotime('+1 year')).'T00:00:00Z', 'Policy: '.$site['base'].'/security-policy.html');
    array_push($lines, 'Preferred-Languages: '.(DOC_LANG === 'en' ? 'en' : DOC_LANG.', en'), 'Canonical: '.$site['base'].'/.well-known/security.txt');
    if (!is_dir(DOC_OUT.'/.well-known')) mkdir(DOC_OUT.'/.well-known');
    file_put_contents(DOC_OUT.'/.well-known/security.txt', implode("\n", $lines)."\n");
}

# Delete the pages an earlier build wrote that no source has any more
function deleteStaleFiles(array $list): void {
    $keep = array_flip(array_column($list, 'file'));
    foreach (glob(DOC_OUT.'/*.html') ?: [] as $file) {
        if (!isset($keep[basename($file)])) unlink($file);
    }
}

# Check every link that stays on the site: the page or the file must exist, and so must the section it points to
function checkLinkList(array $list, array $pages): array {
    $ids = [];
    foreach ($list as $slug => $page) {
        preg_match_all('# id="([^"]+)"#', $pages[$slug], $hits);
        $ids[$page['url']] = array_flip($hits[1]);
    }
    $errs = [];
    foreach ($list as $slug => $page) {
        preg_match_all('# (?:href|src)="([^"]*)"#', $pages[$slug], $hits);
        foreach ($hits[1] as $href) {
            $href = html_entity_decode($href, ENT_QUOTES | ENT_HTML5, 'UTF-8');
            if (preg_match('#^(?:https?:|mailto:|//)#', $href)) continue;
            [$path, $frag] = array_pad(explode('#', $href, 2), 2, '');
            $path = $path === '' ? $page['url'] : (string)strtok($path, '?');
            if (!isset($ids[$path]) && !is_file(DOC_OUT.$path)) $errs[] = $page['url'].' -> '.$href;
            elseif ($frag !== '' && isset($ids[$path]) && !isset($ids[$path][$frag])) $errs[] = $page['url'].' -> '.$href.' (no section)';
        }
    }
    return array_values(array_unique($errs));
}

# Check what a search engine reads first: a title of up to 60 characters and a description of 70 to 160
function checkPageMeta(array $list): array {
    $errs = [];
    foreach ($list as $page) {
        if ($page['robots'] !== '') continue;
        if (mb_strlen($page['head']) > 60) $errs[] = $page['url'].' title has '.mb_strlen($page['head']).' characters';
        $size = mb_strlen($page['description']);
        if ($size < 70 || $size > 160) $errs[] = $page['url'].' description has '.$size.' characters';
    }
    return $errs;
}

# Build the whole site and report what it wrote and what it found wrong
function setSiteBuild(): int {
    $site = require DOC_SRC.'/site.php';
    if (!isset($site['langs'][DOC_LANG])) throw new RuntimeException('The site has no language "'.DOC_LANG.'": site.php names '.implode(', ', array_keys($site['langs'])));
    $site += ['year' => date('Y'), 'boot' => getBootText(), 'base' => $site['langs'][DOC_LANG]['base']];
    foreach (['name', 'short', 'stage'] as $key) $site[$key] = getLangText($site[$key]);
    if (DOC_LANG !== 'en') $site['edit'] = str_replace('/src/pages/', '/src/'.DOC_LANG.'/pages/', $site['edit']);
    if (!is_dir(DOC_OUT)) mkdir(DOC_OUT);
    setSharedFiles();
    $site['css'] = '/assets/site.css?v='.getFileHash(DOC_OUT.'/assets/site.css');
    $site['js'] = '/assets/site.js?v='.getFileHash(DOC_OUT.'/assets/site.js');
    $dates = getDateList();
    $list = getPageList($site, $dates);
    $miss = checkUiList($list);
    foreach ($list as $slug => $page) {
        $fill = getTemplateFill($page['body'], $dates);
        $head = getHeadList(getBodyHtml(getUiBody($page['body'], $slug), $list, $site), getHeadIds($page['file']));
        $text = getPlainText($head['body']);
        $page['body'] = getTableHtml($head['body'], $page['title']);
        $page['toc'] = $page['kind'] === 'doc' && count($head['toc']) > 1 ? $head['toc'] : [];
        $page['head'] ??= $page['title'].' · '.$site['short'];
        $page['lead'] ??= '';
        $page['band'] ??= $page['area'];
        $page['canonical'] = $page['kind'] === 'lost' ? '' : $site['base'].$page['url'];
        $page['nav'] = $page['nav'] ?: $page['title'];
        $page['words'] = DOC_LANG === 'en' ? str_word_count($text) : (int)preg_match_all('#[\pL\pN]+#u', $text);
        $page['fill'] = $fill['tags'];
        $page['more'] = $fill['parts'];
        $page['time'] = max($page['time'], $fill['time']);
        $list[$slug] = $page;
    }
    $site['index'] = setSearchIndex($site, $list);
    $site['foot'] = getFootList($site, $list);
    $flow = [];
    foreach ($site['groups'] as $group) array_push($flow, ...getGroupPages($group));
    $pages = [];
    foreach ($list as $slug => $page) {
        $at = array_search($slug, $flow, true);
        $prev = $at !== false && $at > 0 ? $list[$flow[$at - 1]] : [];
        $next = $at !== false && $at < count($flow) - 1 ? $list[$flow[$at + 1]] : [];
        $page['prev'] = $page['kind'] === 'doc' && $prev !== [] ? getCardHtml($prev['url'], '', '', getLangText('Previous page'), $list, 'prev') : '';
        $page['next'] = $page['kind'] === 'doc' && $next !== [] ? getCardHtml($next['url'], '', '', getLangText('Next page'), $list, 'next') : '';
        $page['crumbs'] = getCrumbList($site, $list, $page);
        $page['nav'] = getNavList($site, $list, $slug);
        $read = sprintf(getLangText('%d min read'), max(1, (int)round($page['words'] / DOC_PACE)));
        $last = sprintf(getLangText('Updated %s'), date(getLangText('j M Y'), $page['time']));
        $page['pills'] = $page['kind'] === 'doc' && $page['robots'] === '' ? [$page['area'], $read, $last] : [];
        $page['edit'] = $page['kind'] === 'doc' && $page['robots'] === '' ? $site['edit'].$slug.'.html' : '';
        $page['ld'] = getJsonData($site, $page);
        $page['body'] = strtr($page['body'], $page['fill']);
        $pages[$slug] = getLayoutHtml($site, $page);
    }
    $hash = setIconSprite($pages);
    foreach ($pages as $slug => $html) {
        $pages[$slug] = str_replace('@ICONS@', $hash, $html);
        file_put_contents(DOC_OUT.'/'.$list[$slug]['file'], $pages[$slug]);
    }
    setSiteMap($list);
    setRobotsFile($site);
    setSecurityFile($site);
    deleteStaleFiles($list);
    $errs = array_merge($miss, checkLinkList($list, $pages), checkPageMeta($list));
    foreach ($errs as $line) fwrite(STDERR, 'WARN '.$line."\n");
    echo count($pages).' pages written to '.DOC_OUT.', '.count($errs).' warnings'."\n";
    return $errs === [] ? 0 : 1;
}

set_error_handler(fn (int $num, string $text, string $file, int $line): never => throw new ErrorException($text, 0, $num, $file, $line));
exit(setSiteBuild());
