<?php
# Author: Eduard Laas
# 2005 - 2026 SLAED
# License: MIT
# Website: slaed.net

# CLI probe for the theme gate and the screenshot runner; pick changes a users row of the site and answers the old value, which the caller puts back
$probework = (string)($argv[2] ?? '');
require_once __DIR__.'/probe_boot.php';
require_once BASE_DIR.'/core/system.php';
require_once __DIR__.'/theme_scratch.php';

# The reasons the runtime refuses each theme name the caller asked about, none for an accepted one; an error instead when checkThemeAssets() disagrees with them
function getProbeThemes(array $list): array {
    $out = [];
    foreach ($list as $name) {
        $out[(string)$name] = getThemeFaults((string)$name);
        if (checkThemeAssets((string)$name) !== ($out[(string)$name] === [])) return ['error' => 'checkThemeAssets() disagrees with getThemeFaults() about '.$name];
    }
    return $out;
}

# getTheme() prefers the signed-in visitor's column, so a theme is selected per account and the old value returned to be put back
function setUserThemeName(string $user, string $theme): array {
    global $db;
    $row = $db->getSqlRow($db->getSqlQuery('SELECT id, theme FROM '.PREFIX_DB.'_users WHERE name = :name', [':name' => $user]));
    if (!$row) return ['error' => 'no account named '.$user];
    $db->getSqlQuery('UPDATE '.PREFIX_DB.'_users SET theme = :theme WHERE id = :id', [':theme' => $theme, ':id' => (int)$row[0]]);
    return ['was' => (string)$row[1], 'now' => $theme];
}

# The files of the active theme from its root: the address and the path the helpers give, and whether the head loads the sound engine for it
function getProbeFiles(): array {
    return ['theme' => getTheme(), 'home' => HOME_PATH, 'url' => getThemeFileUrl('sound/'), 'path' => getThemeFilePath('images/favicon.svg'), 'script' => doScript()];
}

$job = (string)($argv[1] ?? '');
$args = array_slice($argv, 3);
$data = match ($job) {
    'assets' => getProbeThemes($args),
    'file' => getProbeFiles(),
    'make' => setScratchTheme((string)($args[0] ?? 'aurora')),
    'gone' => ['gone' => deleteScratchTheme((string)($args[0] ?? ''))],
    'pick' => setUserThemeName((string)($args[0] ?? ''), (string)($args[1] ?? '')),
    default => ['error' => 'unknown job: '.$job],
};
echo json_encode($data, JSON_UNESCAPED_SLASHES | JSON_UNESCAPED_UNICODE);
