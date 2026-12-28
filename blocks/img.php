<?php
# Author: Eduard Laas
# 2005 - 2027 SLAED
# License: MIT
# Website: slaed.net

if (!defined('BLOCK_FILE')) {
    header('Location: ../index.php');
    exit;
}

global $tpl, $conf;
$bicon = 'images';
$cont = '';

# One random site of the gallery under its own name; a thumbnail is named as its original with .webp behind it
$list = glob(UPLOADS_DIR.'/presentation/sites/thumb/*.webp') ?: [];
if ($list !== []) {
    $file = basename($list[array_rand($list)], '.webp');
    $name = $conf['presentation']['sites'][$file]['name'] ?? pathinfo($file, PATHINFO_FILENAME);
    $cont = $tpl->getHtmlFrag('link', [
        'title' => $name,
        'href' => getUploadUrl('presentation/sites/'.$file),
        'img_src' => getUploadUrl('presentation/sites/thumb/'.$file.'.webp'),
        'img_alt' => $name,
    ]);
}
$content = $tpl->getHtmlFrag('block-content', ['content' => $cont]);
