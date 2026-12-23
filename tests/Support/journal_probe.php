<?php
# Author: Eduard Laas
# 2005 - 2026 SLAED
# License: MIT
# Website: slaed.net

# CLI probe of the journals, configuration and logs in scratch; the rows it adds to _login_log of the site database it deletes again
$pmode = (string)($argv[1] ?? '');
$probework = (string)($argv[2] ?? '');
require_once __DIR__.'/probe_boot.php';
if ($pmode !== 'racer' && !is_dir($probework.'/config')) {
    mkdir($probework.'/config', 0777, true);
    foreach (glob(BASE_DIR.'/config/*.php') ?: [] as $file) {
        if (basename($file) !== 'local.php') copy($file, $probework.'/config/'.basename($file));
    }
}
# A racer only reads the configuration its parent wrote; the scan skips uploads/, which holds gigabytes
if ($pmode !== 'racer') {
    $psec = require $probework.'/config/security.php';
    $psec['security'] = array_merge($psec['security'], ['log' => '1', 'log_a' => '1', 'log_u' => '1', 'log_d' => '1', 'mail_d' => '0',
        'log_size' => ['rotate' => '64', 'race' => '1048576'][$pmode] ?? '10485760', 'dump_skip' => ".git/\nvendor/\ntests/\nuploads/\npublic/"]);
    file_put_contents($probework.'/config/security.php', "<?php\nreturn ".var_export($psec, true).";\n");
    if (is_file($probework.'/config/local.php')) unlink($probework.'/config/local.php');
}
define('CONFIG_DIR', $probework.'/config');
define('CACHE_DIR', $probework.'/cache');
$pkeys = ['pass' => 'pw'.bin2hex(random_bytes(8)), 'cookie' => 'ck'.bin2hex(random_bytes(8)), 'session' => 'ss'.bin2hex(random_bytes(8))];
$_SERVER['REQUEST_METHOD'] = 'POST';
$_SERVER['REQUEST_URI'] = '/index.php?name=account&op=login';
$_POST = ['user_name' => 'probeuser', 'user_password' => $pkeys['pass']];
$_COOKIE = ['probe_cookie' => $pkeys['cookie']];
session_start();
$_SESSION['probe_session'] = $pkeys['session'];
if ($pmode === 'rotate') foreach (['user.log', 'warn.log'] as $name) file_put_contents(LOGS_DIR.'/'.$name, str_repeat("old entry\n", 20));
require_once BASE_DIR.'/core/system.php';

# Read every journal the run left in the scratch folder, keyed by name, so the test can search all of them for a secret; a rotation archive is binary and is reported by name
function getProbeFiles(): array {
    $out = [];
    foreach (scandir(LOGS_DIR) ?: [] as $name) {
        if (is_file(LOGS_DIR.'/'.$name)) $out[$name] = str_ends_with($name, '.log') ? (string)file_get_contents(LOGS_DIR.'/'.$name) : '';
    }
    return $out;
}

# The journals both racers write
function getRaceList(): array {
    return ['warn' => Logger::addWarn(...), 'hack' => Logger::addHack(...), 'user' => Logger::addUser(...)];
}

# Fill a journal past the size limit of the race and answer the number of its lines
function setRaceFill(string $name, string $mark): int {
    $num = 1200;
    $text = '';
    for ($i = 0; $i < $num; $i++) $text .= $mark.' '.$i.' '.substr(str_repeat(sha1($mark.$i), 25), 0, 960)."\n";
    file_put_contents(LOGS_DIR.'/'.$name.'.log', $text, FILE_APPEND);
    return $num;
}

# The lines of a journal and of all its archives
function getRaceLines(string $name): array {
    $list = glob(LOGS_DIR.'/'.$name.'_*') ?: [];
    $text = (string)file_get_contents(LOGS_DIR.'/'.$name.'.log');
    foreach ($list as $path) {
        $zip = str_ends_with($path, '.zip') ? new ZipArchive() : null;
        if ($zip) $text .= ($zip->open($path) === true) ? $zip->getFromIndex(0) : '';
        else $text .= file_get_contents((str_ends_with($path, '.gz') ? 'compress.zlib://' : (str_ends_with($path, '.bz2') ? 'compress.bzip2://' : '')).$path);
    }
    return ['archives' => array_map('basename', $list), 'lines' => array_values(array_filter(explode("\n", $text), static fn(string $v): bool => $v !== ''))];
}

# Side a starts just before a whole second and side b on it, so two archives of one journal would differ in name
function addRaceLines(string $side): void {
    file_put_contents(CACHE_DIR.'/ready-'.$side, '1');
    while (!is_file(CACHE_DIR.'/start')) {
        usleep(1000);
        clearstatcache();
    }
    usleep(20000);
    $time = (float)file_get_contents(CACHE_DIR.'/start') - ($side === 'a' ? 0.005 : 0);
    foreach (array_values(getRaceList()) as $i => $add) {
        while (microtime(true) < $time + $i) continue;
        for ($k = 0; $k < 40; $k++) $add('info', 'race '.$side.' '.$k);
    }
}

# Run two racers at once and answer the lines each journal lost or holds twice
function getRaceData(): array {
    $want = $out = [];
    foreach (array_keys(getRaceList()) as $name) $want[$name] = setRaceFill($name, 'old');
    $proc = [];
    foreach (['a', 'b'] as $side) {
        $cmd = [PHP_BINARY, __FILE__, 'racer', dirname(CACHE_DIR), $side];
        $proc[$side] = proc_open($cmd, [1 => ['file', CACHE_DIR.'/out-'.$side, 'w'], 2 => ['file', CACHE_DIR.'/err-'.$side, 'w']], $pipes);
    }
    $end = microtime(true) + 30;
    while (microtime(true) < $end && !(is_file(CACHE_DIR.'/ready-a') && is_file(CACHE_DIR.'/ready-b'))) {
        usleep(5000);
        clearstatcache();
    }
    file_put_contents(CACHE_DIR.'/start', (string)ceil(microtime(true) + 0.1));
    foreach ($proc as $side => $one) $out['exit'][$side] = [proc_close($one), (string)file_get_contents(CACHE_DIR.'/out-'.$side)];
    $kind = static function (string $line): string {
        $row = json_decode($line, true);
        return is_array($row) ? (string)($row['msg'] ?? '') : implode(' ', array_slice(explode(' ', $line), 0, 2));
    };
    foreach ($want as $name => $num) {
        $data = getRaceLines($name);
        $seen = array_count_values(array_map($kind, $data['lines']));
        $need = array_map(static fn(int $v): string => 'old '.$v, range(0, $num - 1));
        foreach (['a', 'b'] as $side) for ($k = 0; $k < 40; $k++) $need[] = 'race '.$side.' '.$k;
        $out['race'][$name] = ['archives' => $data['archives'], 'lost' => array_values(array_diff($need, array_keys($seen))),
            'twice' => array_keys(array_filter($seen, static fn(int $v): bool => $v > 1)), 'strange' => array_values(array_diff(array_keys($seen), $need))];
    }
    while (fmod(microtime(true), 1) > 0.3) usleep(5000);
    $sum = 0;
    foreach (['one', 'two'] as $mark) {
        $sum += setRaceFill('admin', $mark) + 1;
        Logger::addAdmin('info', 'after '.$mark);
    }
    $out['second'] = ['want' => $sum, 'have' => count(getRaceLines('admin')['lines'])];
    return $out;
}

if ($pmode === 'racer') {
    addRaceLines((string)($argv[3] ?? ''));
    exit;
}
if ($pmode === 'race') {
    echo json_encode(getRaceData());
    exit;
}
if ($pmode === 'scan') {
    addFilescanTask();
    $ptree = file(LOGS_DIR.'/filescan_tree.log', FILE_IGNORE_NEW_LINES) ?: [];
    $pgone = (string)array_shift($ptree);
    file_put_contents(LOGS_DIR.'/filescan_tree.log', implode("\n", $ptree)."\n");
    addFilescanTask();
    echo json_encode(['gone' => explode('||', $pgone)[0], 'lines' => array_map(static fn($v) => json_decode($v, true), file(LOGS_DIR.'/filescan.log') ?: [])]);
    exit;
}
[$pmax] = $db->getSqlRow($db->getSqlQuery('SELECT COALESCE(MAX(id), 0) FROM '.PREFIX_DB.'_login_log')) ?: [0];
addLoginLog(0, false, 'password', 'probeuser');
$db->getSqlQuery('DELETE FROM '.PREFIX_DB.'_login_log WHERE id > :max', ['max' => $pmax]);
if ($pmode === 'rotate') {
    Logger::addWarn('warning', 'probe rotation');
    echo json_encode(['files' => getProbeFiles()]);
    exit;
}
addLoginLog(0, true, 'password', 'probeadmin');
$db->getSqlQuery('DELETE FROM '.PREFIX_DB.'_login_log WHERE id > :max', ['max' => $pmax]);
$pfiles = getProbeFiles();
foreach (array_keys($pfiles) as $name) {
    if ($name !== 'request.log') unlink(LOGS_DIR.'/'.$name);
}
echo json_encode([
    'keys' => $pkeys,
    'files' => $pfiles,
    'params' => (new ReflectionFunction('addLoginLog'))->getNumberOfParameters(),
    'event' => getSecurityEventHours(24),
]);
