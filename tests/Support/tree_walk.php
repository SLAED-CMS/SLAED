<?php
# Author: Eduard Laas
# 2005 - 2027 SLAED
# License: MIT
# Website: slaed.net

# The tree walk of the source gates, which skips scratch themes and probe modules, because another process may build or remove them meanwhile, and the shipped settings

# A production copy keeps the PHP of old releases in uploads/, which is no source
function isTreeSkipped(string $path): bool {
    $root = str_replace('\\', '/', dirname(__DIR__, 2)).'/';
    $path = str_replace('\\', '/', $path);
    if (!str_starts_with($path, $root)) return false;
    $skip = 'storage|uploads|vendor|node_modules|\.git|public/assets|public/templates/scratch-[0-9a-f]{8}|modules/api(?:probe|broken|idle)';
    return preg_match('#^(?:'.$skip.')(?:/|$)#', substr($path, strlen($root))) === 1;
}

# The cut asks the path alone, because a directory removed after listing no longer answers isDir() and the walk would try to open it
function getTreeFiles(string $dir): RecursiveIteratorIterator {
    $tree = new RecursiveDirectoryIterator($dir, FilesystemIterator::SKIP_DOTS);
    $keep = static fn(SplFileInfo $item): bool => !isTreeSkipped($item->getPathname());
    return new RecursiveIteratorIterator(new RecursiveCallbackFilterIterator($tree, $keep));
}

# A delivered file of config/ as the index of git holds it: the stand and an installation write their own settings into the working copy, which is not the delivery
function getShippedConfig(string $name): array {
    $root = dirname(__DIR__, 2);
    $proc = proc_open(['git', '-C', $root, 'show', ':config/'.$name.'.php'], [1 => ['pipe', 'w'], 2 => ['pipe', 'w']], $pipes);
    $code = (string)stream_get_contents($pipes[1]);
    stream_get_contents($pipes[2]);
    fclose($pipes[1]);
    fclose($pipes[2]);
    if (proc_close($proc) !== 0) $code = (string)file_get_contents($root.'/config/'.$name.'.php');
    $file = (string)tempnam(sys_get_temp_dir(), 'slaed_config_');
    file_put_contents($file, $code);
    $data = require $file;
    unlink($file);
    return $data;
}
