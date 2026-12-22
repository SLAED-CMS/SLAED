<?php
# Author: Eduard Laas
# 2005 - 2026 SLAED
# License: MIT
# Website: slaed.net

if (!defined('BLOCK_FILE')) {
    header('Location: ../index.php');
    exit;
}

global $tpl;
$bicon = 'images';
$path = UPLOADS_DIR.'/presentation/sites/thumb';
$ban = is_dir($path) ? array_values(array_filter(scandir($path) ?: [], static fn(string $file): bool => is_file($path.'/'.$file))) : [];

$cont = '';
if ($ban !== []) {
    $list = (count($ban) > 1) ? array_rand($ban, count($ban)) : array_keys($ban);
    shuffle($list);
    foreach ($list as $val) {
        $img = ($cont === '') ? getUploadUrl('presentation/sites/thumb/'.$ban[$val]) : '';
        $cont .= $tpl->getHtmlFrag('link', [
            'title' => 'Лучшие сайты системы',
            'href' => getUploadUrl('presentation/sites/'.$ban[$val]),
            'img_src' => $img,
            'img_alt' => 'Лучшие сайты системы',
        ]);
    }
}
$content = $tpl->getHtmlFrag('block-content', ['content' => $cont]);
