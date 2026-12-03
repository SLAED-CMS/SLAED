<?php
# Author: Eduard Laas
# 2005 - 2026 SLAED
# License: MIT
# Website: slaed.net

if (!defined('ADMIN_FILE') && !defined('SETUP_FILE')) die('Illegal file access');

# A seed statement with each {_NAME} as the quoted value of that language constant, its \n markers as line ends, so the seed takes the language of the installation
function getSeedSql(Database $db, string $sql): string {
    $put = fn(array $m): string => $db->getSqlValue(str_replace('\n', "\n", defined($m[1]) ? constant($m[1]) : $m[1]));
    return (string)preg_replace_callback('/\{(_[A-Z][A-Z0-9_]*)\}/', $put, $sql);
}

# Turn every shipped Node profile into an active type, then seed node.sql, as a type is not created over rubrics of its name, and four starter news; a body spells its line end \n
function addNodeProfiles(int $aid): string {
    global $db, $conf, $fld, $pnt;
    if (($conf['update']['node'] ?? '') !== 'new') return '';
    $srv = new NodeService($db, new NodeContext(0, [], $aid, [], true, true, getIp(), ''), $fld, $pnt);
    $fail = [];
    $news = null;
    foreach (glob(BASE_DIR.'/modules/node/profiles/*.json') ?: [] as $file) {
        $name = basename($file, '.json');
        $step = 'import';
        try {
            $type = $srv->addNodeTypeImport((string)file_get_contents($file));
            $step = 'status';
            $type = $srv->updateNodeTypeStatus($type->name, true, $type->version);
            if ($type->name === 'news') $news = $type;
        } catch (NodeException $err) {
            $fail[] = $name;
            $info = ['name' => $name, 'step' => $step, 'code' => $err->getCode(), 'path' => $err->getMessage()];
            Logger::addSite('error', 'Node: the installation could not finish a profile', $info);
        }
    }
    $file = __DIR__.'/sql/node.sql';
    foreach (is_file($file) ? getSqlbatch((string)file_get_contents($file))['statements'] : [] as $sql) {
        if ($db->getSqlQuery(getSeedSql($db, str_replace('{prefix}', PREFIX_DB, $sql))) !== false) continue;
        $fail[] = 'node.sql';
        Logger::addSite('error', 'Node: the installation could not seed the rubrics', ['path' => $db->getSqlError()['message']]);
    }
    $list = [[1, _SETUP_GUARD_TITLE, _SETUP_GUARD_INTRO, _SETUP_GUARD_BODY], [3, _SETUP_PARTS_TITLE, _SETUP_PARTS_INTRO, _SETUP_PARTS_BODY],
        [2, _SETUP_TOUR_TITLE, _SETUP_TOUR_INTRO, _SETUP_TOUR_BODY], [2, _SETUP_START_TITLE, _SETUP_START_INTRO, _SETUP_START_BODY]];
    try {
        foreach ($news ? $list : [] as $i => [$cid, $title, $intro, $body]) {
            $date = date('Y-m-d H:i:s', time() - (count($list) - 1 - $i) * 86400);
            $input = new NodeInput($cid, [], 'SLAED', $title, $intro, str_replace('\n', "\n", $body), [], 0, true, CommentMode::Open, false, $date, null, [], [], []);
            $srv->addNode($news, $input, NodeStatus::Published);
        }
    } catch (NodeException $err) {
        $fail[] = 'news';
        $info = ['name' => 'news', 'step' => 'starter', 'code' => $err->getCode(), 'path' => $err->getMessage()];
        Logger::addSite('error', 'Node: the installation could not finish a profile', $info);
    }
    if (!setConfigFile('update.php', array_diff_key($conf['update'], ['node' => '']))) Logger::addSite('error', 'Node: the installation mark could not be removed');
    return $fail ? sprintf(_SETUP_NODEFAIL, implode(', ', $fail)) : '';
}
