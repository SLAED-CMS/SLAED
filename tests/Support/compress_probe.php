<?php
# Author: Eduard Laas
# 2005 - 2026 SLAED
# License: MIT
# Website: slaed.net

# CLI probe of addCompress() over the real core; the sources, the archives and the journals lie in scratch
$probework = (string)($argv[1] ?? '');
require_once __DIR__.'/probe_boot.php';
require_once BASE_DIR.'/core/system.php';

# Let the archive be opened and refuse every write into it: a held lock on Windows, a full device elsewhere
function addProbeBlock(string $file): mixed {
    if (PHP_OS_FAMILY !== 'Windows') return file_exists('/dev/full') && symlink('/dev/full', $file);
    $hand = fopen($file, 'c+b');
    return ($hand !== false && flock($hand, LOCK_EX)) ? $hand : false;
}

# Pack a source into an archive that cannot be written; a ZIP name of the full 255 bytes leaves no room for its temporary file
function getProbeRefuse(string $mode, int $size): array {
    $dir = $GLOBALS['probework'].'/'.$mode.$size;
    mkdir($dir);
    $name = ($mode === 'zip') ? str_repeat('a', 251) : 'journal.log';
    $src = $dir.'/journal.log';
    $file = $dir.DIRECTORY_SEPARATOR.$name.'.'.$mode;
    $data = $size ? random_bytes($size) : '';
    file_put_contents($src, $data);
    $hand = ($mode === 'zip') ? true : addProbeBlock($file);
    if ($hand === false) return ['skip' => true];
    $slog = LOGS_DIR.'/error_file.log';
    if (is_file($slog)) unlink($slog);
    $done = addCompress($dir, $src, $name, $mode, true);
    if (is_resource($hand)) fclose($hand);
    clearstatcache();
    $list = is_file($slog) ? array_map(static fn(string $v): string => (string)(json_decode($v, true)['msg'] ?? ''), file($slog, FILE_IGNORE_NEW_LINES)) : [];
    return ['skip' => false, 'done' => $done, 'kept' => is_file($src) && file_get_contents($src) === $data, 'left' => is_file($file),
        'log' => $list, 'want' => [_ERR_WRITE.': '.$file]];
}

# Pack a source into an archive that can be written and compare what it gives back
function getProbePack(string $mode, int $size, bool $del): array {
    $dir = $GLOBALS['probework'].'/good'.$mode.$size;
    if (!is_dir($dir)) mkdir($dir);
    $src = $dir.'/journal.log';
    $data = $size ? random_bytes($size) : '';
    file_put_contents($src, $data);
    $done = addCompress($dir, $src, 'journal.log', $mode, $del);
    clearstatcache();
    $file = $dir.'/journal.log.'.$mode;
    $path = ['zip' => 'zip://'.$file.'#journal.log', 'gz' => 'compress.zlib://'.$file, 'bz2' => 'compress.bzip2://'.$file][$mode];
    return ['done' => $done, 'kept' => is_file($src), 'same' => is_file($file) && file_get_contents($path) === $data];
}

$out = ['caps' => checkCompress(), 'refuse' => [], 'pack' => []];
foreach (array_keys(array_filter($out['caps'])) as $mode) {
    foreach ([5000, 3000000] as $size) $out['refuse'][$mode][$size] = getProbeRefuse($mode, $size);
    foreach ([0, 5000, 65536, 3000000] as $size) foreach ([false, true] as $del) $out['pack'][$mode][$size.($del ? ' delete' : ' keep')] = getProbePack($mode, $size, $del);
}
while (ob_get_level() > 0) ob_end_clean();
echo json_encode($out, JSON_UNESCAPED_SLASHES);
