<?php
# Author: Eduard Laas
# 2005 - 2026 SLAED
# License: MIT
# Website: slaed.net

# The router of `php -S` for PublicTreeTest; it records the files an upload address loads, so the test sees that the core never boots
if (PHP_SAPI !== 'cli-server') {
    http_response_code(404);
    exit;
}
error_reporting(0);
ini_set('display_errors', '0');
$lroot = str_replace('\\', '/', (string)getenv('SLAED_WEB_ROOT'));
$lpath = rawurldecode((string)parse_url((string)($_SERVER['REQUEST_URI'] ?? ''), PHP_URL_PATH));
$lpub = str_replace('\\', '/', dirname(__DIR__, 2)).'/public';
if ($lroot === '' || !is_dir($lroot)) {
    http_response_code(500);
    exit;
}
if (!str_starts_with($lpath, '/uploads/') && !str_starts_with($lpath, '/assets/')) {
    if (!in_array('..', explode('/', $lpath), true) && is_file($lpub.$lpath) && pathinfo($lpath, PATHINFO_EXTENSION) !== 'php') return false;
    http_response_code(404);
    exit;
}
define('UPLOADS_DIR', $lroot.'/uploads');
register_shutdown_function(static function () use ($lroot): void {
    file_put_contents($lroot.'/files.json', json_encode(array_map(static fn(string $v): string => str_replace('\\', '/', $v), get_included_files())));
});
$_SERVER['SCRIPT_NAME'] = '/index.php';
require $lpub.'/index.php';
