<?php
# Author: Eduard Laas
# 2005 - 2027 SLAED
# License: MIT
# Website: slaed.net

# Install the tree this file lies in as a site with the content the probes look for, through the stops of setup.php as a browser does (docs/TESTS.md, A Site For The Tests)
if (PHP_SAPI !== 'cli') {
    http_response_code(404);
    exit;
}
error_reporting(E_ALL);
ini_set('display_errors', '1');

# End with the reason, so a runner stops at this step and not at hundreds of red tests
function setSetupFail(string $text): never {
    fwrite(STDERR, $text."\n");
    exit(1);
}

$root = str_replace('\\', '/', dirname(__DIR__, 2));
$link = rtrim((string)($argv[1] ?? ''), '/');
$home = rtrim((string)($argv[2] ?? $link), '/');
[$host, $user, $pass, $base] = array_pad(explode('|', (string)getenv('SLAED_SITE_DB')), 4, '');
if (is_file($root.'/config/db.php')) setSetupFail('config/db.php is there: this tree is a site already and is not written over');
if ($link === '' || $host === '' || $base === '') setSetupFail('SLAED_SITE_DB=host|user|password|name php tests/Support/setup_site.php http://127.0.0.1:8080');

# One exchange with the installer, whose cookies stay in the handle
$curl = curl_init($link.'/setup.php');
curl_setopt_array($curl, [CURLOPT_RETURNTRANSFER => true, CURLOPT_COOKIEFILE => '', CURLOPT_TIMEOUT => 120]);
$send = static function (array $post) use ($curl): string {
    if ($post) curl_setopt($curl, CURLOPT_POSTFIELDS, http_build_query($post));
    return (string)curl_exec($curl);
};
$said = static fn(string $page): string => trim((string)preg_replace(['#<(script|style)\b.*?</\1>#s', '#<[^>]+>#', '#\s+#'], ' ', $page));
for ($i = 0; $i < 50 && ($page = $send([])) === ''; $i++) usleep(100000);
$tok = (preg_match('#name="token"\s+value="([a-f0-9]{64})"#', $page, $hit) === 1) ? $hit[1] : setSetupFail('setup.php answered without its form at '.$link);

# The database is created here, so one that exists is never filled
$pdo = new PDO('mysql:host='.$host.';charset=utf8mb4', $user, $pass, [PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION]);
$pdo->exec('CREATE DATABASE `'.$base.'` DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_520_ci');

# The answers of the stops: language, server, database, site, administrator; the name of the site is the one the shipped settings carry
$word = bin2hex(random_bytes(12));
$ans = [['lang' => 'ru'], [], ['xhost' => $host, 'xuname' => $user, 'xpass' => $pass, 'xname' => $base, 'xprefix' => 'slaed'],
    ['sname' => (require $root.'/config/global.php')['sitename'], 'surl' => $home, 'spanel' => 'admin'],
    ['aname' => 'probe', 'amail' => 'probe@probe.test', 'apwd' => $word, 'apwd2' => $word, 'auser' => '1']];
foreach ($ans as $stop => $post) {
    $page = $send(['token' => $tok, 'stop' => (string)$stop, 'go' => 'next'] + $post);
    if (preg_match('#name="stop"\s+value="'.($stop + 1).'"#', $page) !== 1) setSetupFail('setup.php did not go on after stop '.$stop.': '.$said($page));
}
do $part = json_decode($send(['token' => $tok, 'stop' => '5', 'go' => 'part']), true); while (!empty($part['more']));
$page = $send(['token' => $tok, 'stop' => '5', 'go' => 'next']);
if (!is_file($root.'/config/db.php')) setSetupFail('setup.php wrote no config/db.php: '.$said($page));

# A site for tests is no installation the master counts
foreach (array_filter([$root.'/config/update.php', $root.'/config/local.php'], is_file(...)) as $file) {
    file_put_contents($file, str_replace('\'upcheck\' => \'1\'', '\'upcheck\' => \'0\'', (string)file_get_contents($file), $num));
    if ($num !== 1) setSetupFail($file.' does not carry the daily check of a new version as expected');
}

# An installation removes its own files, which the tests read
exec('git -C '.escapeshellarg($root).' checkout -- setup public/setup.php public/robots.txt', $out, $code);
if ($code !== 0) setSetupFail('git did not bring the files of the installer back');

# Members beside the administrator, the last one without a comment
$pdo->exec('USE `'.$base.'`');
$pdo->beginTransaction();
$add = $pdo->prepare('INSERT INTO slaed_users (id, name, email, sig, password, block, warnings, field, ip) VALUES (?, ?, ?, \'\', ?, \'\', \'\', \'\', \'127.0.0.1\')');
foreach (range(2, 10) as $id) $add->execute([$id, 'member'.$id, 'member'.$id.'@probe.test', password_hash(bin2hex(random_bytes(12)), PASSWORD_DEFAULT)]);

# Open polls anybody may comment
$add = $pdo->prepare('INSERT INTO slaed_voting (id, modul, title, body, answer, time, enddate, acomm, status) VALUES (?, \'\', ?, \'One|Two|Three\', \'3|2|1\','
    .' NOW() - INTERVAL 1 YEAR, NOW() + INTERVAL 1 YEAR, 2, 1)');
foreach (range(1, 5) as $id) $add->execute([$id, 'Poll '.$id]);

# Comments of members on polls and profiles, all without an answer, and of guests on a material, where each second one answers the first
$add = $pdo->prepare('INSERT INTO slaed_comment (id, pid, cid, modul, time, uid, name, ip, body, status) VALUES (?, ?, ?, ?, NOW() - INTERVAL ? HOUR, ?, ?, \'127.0.0.1\', ?, 1)');
foreach (range(1, 1200) as $id) {
    [$mod, $cid] = match ($id % 6) { 0, 1, 2 => ['voting', $id % 4 + 1], 3, 4 => ['account', $id % 5 + 1], default => ['news', 1] };
    $uid = ($mod === 'news') ? 0 : intdiv($id, 6) % 8 + 2;
    $pid = ($mod === 'news' && $id % 4 === 3) ? 5 : 0;
    $add->execute([$id, $pid, $cid, $mod, 1300 - $id, $uid, ($uid === 0) ? 'Guest' : 'member'.$uid, 'Comment '.$id]);
}
$pdo->exec('UPDATE slaed_voting AS t SET t.comments = (SELECT COUNT(*) FROM slaed_comment WHERE modul = \'voting\' AND cid = t.id)');
$pdo->exec('UPDATE slaed_nodes AS t SET t.comnum = (SELECT COUNT(*) FROM slaed_comment WHERE modul = \'news\' AND cid = t.id) WHERE t.id = 1');
$pdo->commit();
echo 'A site on '.$pdo->query('SELECT VERSION()')->fetchColumn().' at '.$home.': '.$pdo->query('SHOW TABLES')->rowCount()." tables\n";
