<?php
# Author: Eduard Laas
# 2005 - 2026 SLAED
# License: MIT
# Website: slaed.net

# CLI probe for docs/PERFORMANCE.md, section "Copies Without Comments": the copies are written below a document root of its own, so no file of the stand is touched
$probework = (string)($argv[1] ?? '');
if (PHP_SAPI !== 'cli' || !is_dir($probework)) exit(1);
define('FUNC_FILE', true);
define('BASE_DIR', str_replace('\\', '/', dirname(__DIR__, 2)));
define('PUBLIC_DIR', str_replace('\\', '/', $probework));
define('ASSETS_DIR', PUBLIC_DIR.'/assets');
require_once BASE_DIR.'/core/classes/template.php';
error_reporting(0);

$css = 'templates/one/assets/css/theme.css';
$js = 'plugins/system/one.js';
$list = [$css => "/* One */\na { b: url(../images/c.png) }\n", $js => "// Two\nvar a = '//';\n",
    'plugins/htmx/two.js' => "// Three\n", 'plugins/system/bad.js' => "var a = 'open\n"];
foreach ($list as $file => $text) {
    if (!is_dir(PUBLIC_DIR.'/'.dirname($file))) mkdir(PUBLIC_DIR.'/'.dirname($file), 0777, true);
    file_put_contents(PUBLIC_DIR.'/'.$file, $text);
}
$map = array_fill_keys([...array_keys($list), 'templates/gone/assets/css/theme.css'], 'abcdef0123');
umask(0077);
file_put_contents(PUBLIC_DIR.'/assets', 'A file in the place of the folder');
$out = ['closed' => Template::setAssetCopies($map)];
unlink(PUBLIC_DIR.'/assets');
error_clear_last();
$out['first'] = Template::setAssetCopies($map);
$path = PUBLIC_DIR.'/assets/'.$js;
$out['text'] = ['css' => file_get_contents(PUBLIC_DIR.'/assets/'.$css), 'js' => file_get_contents($path)];
$out['mode'] = [fileperms($path) & 0777, fileperms(dirname($path)) & 0777];
touch($path, 1000000000);
Template::setAssetCopies($map);
clearstatcache();
$out['kept'] = filemtime($path) === 1000000000;
file_put_contents(PUBLIC_DIR.'/'.$js, "// Two\nvar a = 2;\n");
$out['again'] = Template::setAssetCopies($map);
$out['next'] = file_get_contents($path);
$out['left'] = count(glob(dirname($path).'/*') ?: []);
$out['last'] = error_get_last()['message'] ?? '';
echo json_encode($out, JSON_UNESCAPED_SLASHES);
