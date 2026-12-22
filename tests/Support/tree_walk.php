<?php
# Author: Eduard Laas
# 2005 - 2026 SLAED
# License: MIT
# Website: slaed.net

# The walk of the repository tree shared by every gate that reads the source, so runtime output, asset copies included, and third-party trees are never entered
# Neither is a scratch theme in public/templates/ nor a module of the API probe: another process builds and removes them while this walk may be under way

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
