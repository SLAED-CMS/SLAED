<?php
# Author: Eduard Laas
# 2005 - 2026 SLAED
# License: MIT
# Website: slaed.net

# The router of `php -S` for tests/Support/route_probe.php: the real entries over scratch folders, with the visitor named by the header X-Probe-Who
if (PHP_SAPI !== 'cli-server') {
    http_response_code(404);
    exit;
}
ini_set('display_errors', '0');
ini_set('log_errors', '0');
$rroot = str_replace('\\', '/', (string)getenv('SLAED_ROUTE_ROOT'));
$rpath = (string)parse_url((string)($_SERVER['REQUEST_URI'] ?? ''), PHP_URL_PATH);
if ($rroot === '' || !is_dir($rroot.'/config')) {
    http_response_code(500);
    exit;
}
if (preg_match('#^/(templates|plugins)/[A-Za-z0-9_/-]+(\.[A-Za-z0-9_-]+)*\.(css|js|woff2?|png|webp|svg|jpg|gif|ico)$#D', $rpath)) return false;
if (preg_match('#^/[A-Za-z0-9_-]+\.(html|txt|ico|xml)$#D', $rpath) && is_file(dirname(__DIR__, 2).'/public'.$rpath)) return false;
if (preg_match('#^/assets/(?:templates|plugins)/[A-Za-z0-9_/-]+(?:\.[A-Za-z0-9_-]+)*\.(css|js)$#D', $rpath, $rhit) && is_file($rroot.$rpath)) {
    header('Content-Type: text/'.(($rhit[1] === 'css') ? 'css' : 'javascript'));
    readfile($rroot.$rpath);
    exit;
}
define('BASE_DIR', str_replace('\\', '/', dirname(__DIR__, 2)));
define('PUBLIC_DIR', BASE_DIR.'/public');
$rdirs = ['CONFIG_DIR' => 'config', 'BACKUP_DIR' => 'backup', 'CACHE_DIR' => 'cache', 'COUNTER_DIR' => 'counter', 'LOGS_DIR' => 'logs', 'SITEMAP_DIR' => 'sitemap',
    'CAPTCHA_DIR' => 'captcha', 'UPLOADS_DIR' => 'uploads', 'UPDATE_DIR' => 'update', 'LAYOUT_DIR' => 'layout', 'ASSETS_DIR' => 'assets'];
foreach ($rdirs as $rkey => $rdir) define($rkey, $rroot.'/'.$rdir);
require_once __DIR__.'/test_keys.php';
$rglob = require CONFIG_DIR.'/global.php';
$rwho = (string)($_SERVER['HTTP_X_PROBE_WHO'] ?? '');
$rusers = ['anna' => '2:anna:hash-anna', 'boris' => '3:boris:hash-boris', 'clara' => '4:clara:hash-clara', 'helper' => '5:helper:hash-helper',
    'mailer' => '16:mailer:$2y$12$OmJ8Kb9NGj277ClzEh3gyuNwmPjLIXTkRED.be/AiSCwbyyuFvd.q'];
$radmins = ['root' => '1:root:hash-root', 'moder' => '2:moder:hash-moder', 'boss' => '3:boss:hash-boss', 'docsman' => '4:docsman:hash-docsman',
    'helper' => '5:helper:hash-helper'];
if (isset($rusers[$rwho])) $_COOKIE[$rglob['user_c'].'-account'] = getProbeAccount($rusers[$rwho]);
# The session of an API request is read at its end, because the reply removes every header, so a missing cookie there proves nothing
if (str_starts_with($rpath, '/api/')) {
    register_shutdown_function(static function () use ($rroot): void {
        $rload = array_map(static fn(string $v): string => str_replace('\\', '/', $v), get_included_files());
        file_put_contents($rroot.'/api.json', json_encode(['files' => $rload, 'session' => session_status() === PHP_SESSION_ACTIVE]));
    });
} else {
    session_start();
}
if (isset($radmins[$rwho])) [$_SESSION[$rglob['admin_c']], $_SESSION[$rglob['admin_c'].'-time']] = [base64_encode($radmins[$rwho]), time()];
foreach (['HTTP_HOST', 'REQUEST_URI', 'HTTP_REFERER', 'HTTP_USER_AGENT'] as $rkey) if (isset($_SERVER[$rkey])) putenv($rkey.'='.$_SERVER[$rkey]);
chdir(PUBLIC_DIR);
$radmin = $rpath === '/admin.php' || str_starts_with($rpath, '/admin.php/');
unset($rroot, $rpath, $rdirs, $rkey, $rdir, $rglob, $rusers, $radmins, $rhit);
$_SERVER['SCRIPT_NAME'] = $radmin ? '/admin.php' : '/index.php';
require PUBLIC_DIR.($radmin ? '/admin.php' : '/index.php');
