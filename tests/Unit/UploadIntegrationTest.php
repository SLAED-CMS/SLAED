<?php

namespace Tests\Unit;

use PHPUnit\Framework\Attributes\Test;
use PHPUnit\Framework\TestCase;

# The half of the Upload class no double can answer: the resolver, the service accessor and the adapters; nothing here writes to the site
final class UploadIntegrationTest extends TestCase
{
    # The raw answer of each probe run, kept before any assertion so a failed probe is not started again by the next test
    private static array $outs = [];

    private const ADAPTERS = [
        'core/system.php' => 'addEditorUpload',
        'modules/account/index.php' => 'savehome',
        'admin/modules/uploads.php' => 'fmupload',
    ];

    private static array $probe = [];
    private static array $files = [];

    # Run one probe scenario in a fresh process on the shipped configuration and memoize its report for every test of the class
    private function getProbe(string $mode): array
    {
        if (isset(self::$probe[$mode])) return self::$probe[$mode];
        $script = dirname(__DIR__).'/Support/upload_probe.php';
        $work = str_replace('\\', '/', sys_get_temp_dir()).'/slaed_upload_live_'.$mode;
        $out = self::$outs[__FUNCTION__.$mode] ??= (string)shell_exec(escapeshellarg(PHP_BINARY).' '.escapeshellarg($script).' '.escapeshellarg($mode).' '
            .escapeshellarg($work).' 2>&1');
        $data = json_decode($out, true);
        $this->assertIsArray($data, 'Probe '.$mode.' did not return JSON: '.$out);
        if (!empty($data['error'])) $this->markTestSkipped('Probe '.$mode.': '.$data['error']);
        return self::$probe[$mode] = $data;
    }

    # Read one repository file once per run
    private function getFile(string $path): string
    {
        if (isset(self::$files[$path])) return self::$files[$path];
        $full = dirname(__DIR__, 2).'/'.$path;
        $this->assertFileExists($full);
        return self::$files[$path] = (string)file_get_contents($full);
    }

    # Cut one function body, closing brace matched at the declaration indent since a class method does not close at column zero
    private function getBody(string $path, string $name): string
    {
        $code = $this->getFile($path);
        $from = strpos($code, 'function '.$name.'(');
        $this->assertNotFalse($from, $name.'() is gone from '.$path);
        $head = strrpos(substr($code, 0, $from), "\n");
        $line = substr($code, $head + 1, $from - $head - 1);
        $pad = str_repeat(' ', strlen($line) - strlen(ltrim($line)));
        $stop = strpos($code, "\n".$pad."}\n", $from);
        $this->assertNotFalse($stop, $name.'() in '.$path.' has no closing brace at its own indentation');
        return substr($code, $from, $stop - $from);
    }

    # A rule one field short is normalised on the first write and every later write reproduces that string
    #[Test]
    public function everyShippedRecordRoundTripsThroughTheResolver(): void
    {
        $data = $this->getProbe('resolver');
        $this->assertNotEmpty($data['records'], 'The shipped configuration holds no module record at all');
        foreach ($data['records'] as $mod => $row) {
            $this->assertSame(count($data['keys']), $row['fields'], 'The normalised record '.$mod.' does not carry one field per named key');
            $this->assertTrue($row['kept'], 'Normalising the record '.$mod.' changed a value it already carried');
            $this->assertTrue($row['stable'], 'setUploadRuleData(getUploadRuleData('.$mod.')) does not reproduce a normalised string');
            $this->assertTrue($row['ok'], 'The record '.$mod.' resolves to a directory that does not exist');
        }
    }

    # The guest limit falls back to the user one when its position is absent, because zero means no limit and would hand an unbounded list to the one role that never had one
    #[Test]
    public function aRuleWithoutTheAppendedKeyFallsBackToTheUserLimit(): void
    {
        $data = $this->getProbe('resolver');
        $this->assertSame(8, $data['old']['userfiles'], 'A rule written short lost its user limit');
        $this->assertSame($data['old']['userfiles'], $data['old']['guestfiles'], 'A rule without the guest limit did not fall back to the user limit');
    }

    # An unknown key fails closed and never quietly hands back the general record, which is what would turn any directory into an editor upload target
    #[Test]
    public function anUnknownKeyNeverResolvesTheGeneralRecord(): void
    {
        $data = $this->getProbe('resolver');
        $this->assertFalse($data['unknown']['ok'], 'An unknown module resolved successfully');
        $this->assertSame('', $data['unknown']['ext'], 'An unknown module inherited an extension list');
        $this->assertNotSame($data['allext'], $data['unknown']['ext'], 'An unknown module was answered with the all record');
        $this->assertSame(count($data['keys']), $data['unknown']['keys'], 'A failed resolution drops named fields, so a caller reading one limit would fatal');
    }

    # A short or empty string is a configuration mistake, not a crash: the resolver answers the full key set with zeros
    #[Test]
    public function aMalformedRecordDoesNotFatal(): void
    {
        $data = $this->getProbe('resolver');
        $this->assertSame('gif', $data['short']['ext'], 'A one field record lost its only value');
        $this->assertSame(0, $data['short']['quota'], 'A missing field did not default to the disabled value');
        $this->assertSame(0, $data['short']['guest'], 'A missing guest flag did not default to closed');
        $this->assertFalse($data['empty']['ok'], 'An empty record resolved successfully');
    }

    # The field place must answer field for field what the account module assembled by hand, because the markup relies on that rule
    #[Test]
    public function thePlaceResolverAnswersWhatTheModulesAssembledByHand(): void
    {
        $data = $this->getProbe('place');
        $this->assertSame([], $data['hand']['users.avatar'], 'users.avatar no longer answers what modules/account/index.php built by hand');
    }

    # An attachment place is getUploadRuleData() and never a second reading of the same configuration, so every key that helper answers survives the resolver unchanged
    #[Test]
    public function anAttachmentPlaceIsTheModuleRuleItself(): void
    {
        $data = $this->getProbe('place');
        $this->assertSame([], $data['attach'], 'forum.attach no longer equals getUploadRuleData(forum)');
        $rule = $data['rules']['forum.attach'];
        $this->assertSame('forum', $rule['mod'], 'An attachment place lost the module it belongs to');
        $this->assertSame('forum', $rule['store'], 'An attachment place no longer stores into the directory of its own module');
        $this->assertTrue($rule['canlink'], 'An attachment place refuses an address, which the editor has always accepted');
        $this->assertSame(['editorUpload', 'editorFiles', 'editorDelete', 'editorArchive'], $rule['ops'], 'An attachment place no longer permits all four editor routes');
    }

    # The grammar lives in the resolver alone, so everything that is not one module and one slot separated by one dot is refused before a configuration is read
    #[Test]
    public function everyMalformedPlaceIsRefused(): void
    {
        $data = $this->getProbe('place');
        foreach ($data['bad'] as $place => $okay) {
            $this->assertFalse($okay, 'The place '.($place === '' ? 'an empty string' : $place).' resolved successfully');
        }
        $this->assertArrayHasKey('Users.Avatar', $data['bad'], 'The uppercase probe is gone, so the grammar is no longer proven case sensitive');
        $this->assertArrayHasKey('users.avatar.x', $data['bad'], 'The three segment probe is gone, so the grammar is no longer proven to hold one dot');
        $this->assertArrayHasKey('files.dist', $data['bad'], 'The place of the removed catalogue is no longer proven to be refused');
    }

    # A field place permits the listing route alone, because the other three reachable would create orphaned files
    #[Test]
    public function theAccessMatrixOfTheFieldPlaceHolds(): void
    {
        $data = $this->getProbe('place');
        $avat = $data['rules']['users.avatar'];
        $this->assertSame('account', $avat['mod'], 'users.avatar is moderated as the first segment of its own name instead of as account');
        $this->assertSame(['editorFiles'], $avat['ops'], 'users.avatar permits a route its window never offers');
        $this->assertFalse($avat['canlink'], 'users.avatar accepts an address, which resolves against no avatar directory');
        $this->assertSame(0, $avat['guestupload'], 'A guest may upload an avatar, and a guest owns no account to upload one into');
        $this->assertSame(0, $avat['guestfiles'], 'A guest is offered a listing of avatars, and a guest owns none');
        $this->assertSame(250, $avat['moderfiles'], 'The moderator cap of users.avatar is not the shipped one of config/uploads.php');
        $this->assertSame(100, $avat['userfiles'], 'The member cap of users.avatar is not the shipped one of config/uploads.php');
        $this->assertSame(1, $avat['maxfiles'], 'A field place takes more than one file, and nothing outside the editor offers a batch');
        $this->assertSame(536870912, $avat['maxquota'], 'The quota of users.avatar is not the shipped aquota, so its window draws a bar over a number nobody set');
    }

    # The upload right of users.avatar is its own switch, and the rule reads it on every call instead of remembering the shipped value
    #[Test]
    public function theAvatarUploadRightIsItsSwitch(): void
    {
        $data = $this->getProbe('place');
        $more = $data['rights'];
        $this->assertSame(($more['aupload'] === 1) ? 1 : 0, $data['rules']['users.avatar']['userupload'], 'The member upload right of users.avatar is not aupload');
        $shut = $data['locked'];
        $this->assertSame(0, $shut['aupload'], 'An avatar may be uploaded where the avatar upload switch is off');
    }

    # The directory of a place is the configured one in the three forms its readers need
    #[Test]
    public function theDirectoryOfAPlaceIsTheConfiguredOne(): void
    {
        $data = $this->getProbe('place');
        $avat = $data['rules']['users.avatar'];
        $this->assertSame($data['dirs']['users.avatar'], $avat['store'], 'An avatar no longer lands in the configured avatar folder below the upload root');
        $this->assertSame('/uploads/'.$avat['store'], $avat['dir'], 'The two relative directory forms of users.avatar disagree');
        $this->assertStringEndsWith('/'.$avat['store'], $avat['path'], 'The absolute directory of users.avatar is not the relative one below the upload root');
    }

    # A Node type keeps its files in uploads/node/<type>, and the place rule, the plain rule and the folder function agree on it
    #[Test]
    public function theFolderOfATypeLiesBelowTheRootOfTheTypes(): void
    {
        $node = $this->getProbe('place')['node'];
        if ($node['type'] === '') $this->markTestSkipped('The stand registers no Node type');
        $this->assertSame($node['base'].'/node', $node['root'], 'NODE_DIR is not the folder node of the upload root');
        $this->assertSame('node/'.$node['type'], $node['folder'], 'getUploadFolder() does not name the folder of a registered type below the root of the types');
        $this->assertSame('node/zzfresh', $node['fresh'], 'A type named through the flag is not placed below the root of the types');
        $this->assertSame('forum', $node['module'], 'A module left the upload root');
        $this->assertSame('node/'.$node['type'], $node['store'], 'The upload service stores the files of a type outside uploads/node/<type>');
        $this->assertSame('', $node['dir'], 'The private folder of a type has an address of its own; only the route of its owner builds one');
        $this->assertSame($node['root'].'/'.$node['type'], $node['path'], 'The absolute folder of the place is not the one below NODE_DIR');
        $this->assertSame($node['path'], $node['plain'], 'getUploadRuleData() and the place rule disagree about the folder of a type');
    }

    # Editor routes travel on the place, not the module, because filterVar() empties a string with a dot and the index.php guard would drop them
    #[Test]
    public function everyEditorRouteTravelsOnThePlace(): void
    {
        $rule = $this->getBody('core/system.php', 'getEditorRouteRule');
        $this->assertStringContainsString("getVar('get', 'place', 'raw', '')", $rule, 'The shared guard reads the place through a filter that empties a dot');
        $this->assertStringContainsString('getUploadPlaceRule(', $rule, 'The shared guard resolves something other than the place rule');
        $this->assertStringNotContainsString("getVar('get', 'mod'", $rule, 'The shared guard still reads the module parameter, which cannot carry a place at all');
        $code = $this->getFile('public/index.php');
        $from = strpos($code, 'elseif ($go == 4)');
        $stop = strpos($code, 'elseif ($go == 5)');
        $this->assertNotFalse($from, 'The editor branch of the front controller is gone');
        $this->assertNotFalse($stop, 'The branch after the editor one is gone, so the slice below would run past the routes it claims about');
        $part = substr($code, $from, $stop - $from);
        $this->assertStringContainsString("getVar('get', 'place', 'raw', '')", $part, 'The entry guard reads no place, so a request carrying one dies before any route');
        $this->assertStringNotContainsString("getVar('get', 'mod'", $part, 'The entry guard of the editor branch still demands a module, which no endpoint URL carries any more');
    }

    # The ops gate stands in the shared guard, so no route can ship with it quietly missing
    #[Test]
    public function aPlaceIsRefusedTheRouteItDoesNotPermit(): void
    {
        $rule = $this->getBody('core/system.php', 'getEditorRouteRule');
        $gate = strpos($rule, "in_array(getVar('req', 'op', 'var', ''), \$rul['ops'], true)");
        $this->assertNotFalse($gate, 'The shared guard never asks whether the place permits the route that was dispatched');
        $this->assertStringContainsString("\$rul['ops'], true)) getEditorJson(['ok' => false, 'error' => _ACCESSDENIED])", $rule, 'The ops gate refuses in words of its own');
        $this->assertLessThan(strpos($rule, 'checkEditorUploadAccess('), $gate, 'The ops gate runs after the right of the visitor and not before it');
        $this->assertLessThan(strpos($rule, 'checkSiteToken('), $gate, 'The ops gate runs after the token, so a valid token decides a route the place never permitted');
        $data = $this->getProbe('place');
        foreach (['users.avatar'] as $place) {
            $ops = $data['rules'][$place]['ops'];
            $this->assertNotContains('editorUpload', $ops, $place.' permits the upload route, so the gate above would let a file in beside its own form');
            $this->assertNotContains('editorDelete', $ops, $place.' permits the deletion route, whose window offers no button for it');
            $this->assertNotContains('editorArchive', $ops, $place.' permits the packing route, whose window offers no button for it');
        }
    }

    # Both ends of the contract migrate together: the four endpoint URLs are built beside the editor and carry the attachment place of the module instead of its name
    #[Test]
    public function everyEndpointUrlCarriesThePlace(): void
    {
        $drv = $this->getFile('core/helpers.php');
        $this->assertStringContainsString(".'.attach'", $drv, 'The editor no longer names the attachment place of its module, so its URLs carry nothing the routes can resolve');
        foreach (['editorUpload', 'editorFiles', 'editorDelete', 'editorArchive'] as $op) {
            $this->assertStringContainsString('op='.$op.'&place=', $drv, 'The endpoint URL of '.$op.' does not carry a place');
        }
        $this->assertStringNotContainsString('&mod=', $drv, 'An endpoint URL still carries the module parameter, which the front controller no longer reads');
    }

    # The file context is built from the place rule alone, which already carries the directory and the module it is moderated as, so no caller hands the same place down beside it
    #[Test]
    public function theFileContextIsBuiltFromThePlaceRule(): void
    {
        $code = $this->getFile('core/system.php');
        $this->assertSame(1, substr_count($code, 'function getUploadFileArea('), 'The file context of an upload place is built somewhere other than the one resolver');
        $area = $this->getBody('core/system.php', 'getUploadFileArea');
        $this->assertStringContainsString("\$rule['mod']", $area, 'The context works out the module beside the rule that already answers it');
        $this->assertStringContainsString("(string)\$rule['path']", $area, 'The context opens a root other than the directory of the place');
        foreach (['addEditorUpload', 'getEditorFileJson', 'setEditorFileRun'] as $name) {
            $this->assertStringContainsString('getUploadFileArea($rul)', $this->getBody('core/system.php', $name), $name.'() builds its context on something else');
        }
    }

    # A path sent by a form is checked for existence and owner in one place, because a drifting copy is the one that stops asking
    #[Test]
    public function theTakenPathIsResolvedInOnePlace(): void
    {
        $code = $this->getFile('core/system.php');
        $this->assertSame(1, substr_count($code, 'function getUploadTakenFile('), 'The stored pick of a form is resolved somewhere other than the one resolver');
        $body = $this->getBody('core/system.php', 'getUploadTakenFile');
        $this->assertStringContainsString(
            'getUploadFileArea($rule)->getFileData($take)',
            $body,
            'The path is read past the place context, so a name reaching outside the directory would answer'
        );
        $this->assertStringContainsString("\$one['kind'] === 'dir'", $body, 'A directory answers as a file, so a pick could name the store itself');
        $this->assertStringContainsString(
            'FileManager::getFileOwner(',
            $body,
            'A stored file is taken on the word of the client, which is the one thing a path from a form may never be'
        );
        $this->assertStringContainsString(
            'getEditorFileOwner($mod)',
            $body,
            'The resolver writes an owner of its own, so its answer and the listing disagree about whose file it is'
        );
        $this->assertStringContainsString(
            '!checkUploadModer($mod)',
            $body,
            'The ownership test excuses nobody, or excuses more than the place moderator the deletion route already excuses'
        );
        $this->assertLessThan(
            strpos($body, 'checkUploadModer('),
            strpos($body, "'gone'"),
            'The role is consulted before the file is known to exist, so the moderator would be excused the existence test as well'
        );
        foreach (['modules/account/index.php' => 'savehome'] as $path => $name) {
            $this->assertStringContainsString('getUploadTakenFile(', $this->getBody($path, $name), $path.' resolves a stored pick on its own again');
        }
    }

    # The upload route stores into the directory the place named and never into a module directory it derived from the name, which is what lets a field place point anywhere
    #[Test]
    public function theUploadRouteStoresIntoTheDirectoryOfThePlace(): void
    {
        $body = $this->getBody('core/system.php', 'addEditorUpload');
        $this->assertStringContainsString("(string)\$rul['store']", $body, 'The upload route names its destination itself instead of taking the one the place resolved');
        $this->assertLessThan(strpos($body, 'getUploadFileArea('), strpos($body, 'addUploadedFiles('),
            'The file context is built before the write, so the first upload into a folder the write creates reports a stored file as a failure');
    }

    # The accessor builds one instance over the upload root and is the only place that names it; the lock directory belongs to the protocol and is named by FileManager alone
    #[Test]
    public function theServiceIsBuiltOnceOverTheDocumentedPaths(): void
    {
        $data = $this->getProbe('service');
        $this->assertTrue($data['same'], 'getUploadService() built a second instance');
        $this->assertSame($data['wantroot'], $data['root'], 'The service was not built on UPLOADS_DIR');
        $this->assertNotContains('lockdir', $data['fields'], 'The upload service holds a lock directory of its own again');
        $this->assertSame($data['wantlock'], $data['held'], 'The lock of the file layer is not one file named after the directory it guards');
        $this->assertCount(21, $data['types'], 'The type policy no longer holds the canonical 21 formats');
    }

    # A direct construction would put the root and the lock directory in a second place
    #[Test]
    public function noAdapterBuildsTheClassItself(): void
    {
        foreach (self::ADAPTERS as $path => $name) {
            $this->assertStringNotContainsString('new Upload(', $this->getBody($path, $name), $name.'() constructs the class instead of using the accessor');
        }
        $code = $this->getFile('core/system.php');
        $this->assertSame(1, substr_count($code, '= new Upload('), 'core/system.php builds the class somewhere other than the accessor');
        $this->assertStringContainsString('new Upload(', $this->getBody('core/system.php', 'getUploadService'), 'The accessor no longer builds the class');
    }

    # The publish call sits behind the guard of its flow, so a bad token or a failed business check never reaches the class
    #[Test]
    public function everyAdapterGuardsThePublishCall(): void
    {
        $guards = [
            'core/system.php' => 'getEditorRouteRule(',
            'modules/account/index.php' => 'checkSitePost(',
            'admin/modules/uploads.php' => 'checkAdminPost(',
        ];
        foreach (self::ADAPTERS as $path => $name) {
            $body = $this->getBody($path, $name);
            $gate = strpos($body, $guards[$path]);
            $call = strpos($body, 'getUploadService()->add');
            $this->assertNotFalse($gate, $name.'() has no token check at all');
            $this->assertNotFalse($call, $name.'() no longer publishes through the service');
            $this->assertLessThan($call, $gate, $name.'() reaches the upload service before it checks its token');
        }
        $rule = $this->getBody('core/system.php', 'getEditorRouteRule');
        $this->assertStringContainsString('checkSiteToken(', $rule, 'The shared guard of the editor routes carries no token check at all');
        $this->assertStringContainsString('checkEditorUploadAccess(', $rule, 'The shared guard of the editor routes decides nothing about access');
    }

    # An integer cast turns every owner token into zero, which would make every guest match every other guest
    #[Test]
    public function theOwnerTokenIsResolvedInOnePlaceAndComparedAsAString(): void
    {
        $code = $this->getFile('core/system.php');
        $body = $this->getBody('core/system.php', 'getEditorFileOwner');
        $this->assertStringContainsString('hash_hmac(', $body, 'The guest owner is not derived, so the stored name would carry the session itself');
        $this->assertStringNotContainsString('return session_id()', $body, 'The guest owner is the session id, which a public file name must never carry');
        $this->assertStringNotContainsString("'upload|'.session_id()", $body, 'An empty session id is derived instead of refused, so every guest would share one token');
        $this->assertSame(1, substr_count($code, 'function getEditorFileOwner('), 'The owner resolver exists more than once');
        foreach (['addEditorUpload', 'getEditorFileJson'] as $name) {
            $this->assertStringContainsString('getEditorFileOwner(', $this->getBody('core/system.php', $name), $name.'() decides ownership on its own');
        }
        $list = $this->getBody('core/system.php', 'getEditorFileJson');
        $read = 'The route no longer reads the owner off the file layer and takes the stored name apart again';
        $this->assertStringContainsString("FileManager::getFileOwner(\$one['name']) !== \$tok", $list, $read);
        $this->assertStringNotContainsString('preg_match(', $list, 'The route carries a pattern of its own beside the one of the file layer');
        $cast = 'The owner is compared as an integer, so every guest token collapses to zero and matches every other guest';
        $this->assertDoesNotMatchRegularExpression('#\(int\) *(?:\$tok|FileManager::getFileOwner)#', $list, $cast);
        $note = 'The ownership pattern matches digits only again, so a guest token never resolves';
        $this->assertMatchesRegularExpression('#\(\[a-zA-Z0-9\]\+\)#', $this->getFile('core/classes/filemanager.php'), $note);
    }

    # The listing route has no access rule of its own, the owner token narrows the list and a role only picks the limit
    #[Test]
    public function theListingRouteLeavesAccessToTheOneGate(): void
    {
        $body = $this->getBody('core/system.php', 'getEditorFileJson');
        $this->assertStringContainsString('getEditorRouteRule(', $body, 'The listing route no longer passes the one guard that decides access');
        $this->assertSame(1, substr_count($body, 'is_user('), 'The route tests membership beside the limit choice, which is a role rule beside the settings');
        $this->assertMatchesRegularExpression('#\$lim = .*is_user\(\).*guestfiles#', $body, 'Membership no longer chooses which of the three limits applies');
        $this->assertSame(1, substr_count($body, "'ok' => true"), 'The route answers a list twice, so one of them is an early answer beside the settings');
        foreach (['moderfiles', 'userfiles', 'guestfiles'] as $key) {
            $this->assertStringContainsString("\$rul['".$key."']", $body, 'The listing limit never reads '.$key.', so one role is bounded by the limit of another');
        }
    }

    # A limit of files stored as 0 lifts the limit, as the hint of the form and the listing route say, so the save keeps the zero rather than a number of its own
    #[Test]
    public function theSaveOfTheSettingsKeepsAZeroLimit(): void
    {
        $body = $this->getBody('admin/modules/uploads.php', 'configsave');
        foreach (['asum', 'usum', 'gsum'] as $key) {
            $this->assertStringContainsString('$x'.$key.' = intval($'.$key.'[$i] ?? 0);', $body, 'The save replaces a zero of '.$key.' by a number of its own');
        }
    }

    # Every adapter that writes a row checks the result and compensates the exact path it just published, and logs a compensation that itself failed
    #[Test]
    public function everyDatabaseWriteIsCheckedAndCompensated(): void
    {
        foreach (['modules/account/index.php' => 'savehome'] as $path => $name) {
            $body = $this->getBody($path, $name);
            $this->assertStringContainsString('deleteStoredFile(', $body, $name.'() does not compensate a failed row write');
            $this->assertStringContainsString('Logger::addFile(', $body, $name.'() does not log a compensation that failed');
            $this->assertMatchesRegularExpression('#!\$?[a-z]*(->getSqlQuery|done)#', $body, $name.'() does not test the result of its own write');
        }
    }

    # Held at the source because a build with every decoder never reaches the branch, where a silent true would pass a file on its header alone
    #[Test]
    public function aMissingImageDecoderFailsClosed(): void
    {
        $body = $this->getBody('core/classes/upload.php', 'getDecodeError');
        $this->assertStringContainsString('!function_exists($call))', $body, 'The decode check no longer asks whether the decoder of this type exists');
        $this->assertStringContainsString("addCapsNote('decoder_missing')", $body, 'A missing decoder is no longer recorded as the server capability it is');
        $this->assertStringContainsString("return 'unsupported';", $body, 'A missing decoder no longer fails closed');
        $this->assertStringNotContainsString('return true', $body, 'The decode check can still answer true without decoding anything');
        $this->assertStringContainsString('"ext-gd"', $this->getFile('composer.json'), 'ext-gd is not a require, so a build without it would refuse every image');
        $data = $this->getProbe('service');
        $this->assertSame([], $data['nodecoder'], 'This build has no decoder for '.implode(', ', $data['nodecoder']).', so the fail closed branch is live here');
    }

    # One stored value is one line however long, because a configuration file is data and the line limit governs only written code
    #[Test]
    public function theConfigurationWritersKeepOneValueOnOneLine(): void
    {
        $body = $this->getBody('core/system.php', 'getConfigCode');
        $this->assertStringNotContainsString('$wrap', $body, 'The writer splits a long value across lines again');
        $this->assertStringNotContainsString("\$ind.'    .'", $body, 'The writer emits a concatenation again');
        $this->assertStringNotContainsString('$wrap', $this->getFile('public/update.php'), 'The update writer would produce files the panel writer would not');
        foreach (['config/filetype.php', 'config/uploads.php', 'config/users.php'] as $path) {
            $this->assertDoesNotMatchRegularExpression("#\n\s+\.'#", $this->getFile($path), $path.' still carries a value split across lines');
        }
    }

    # The generic upload fallback of the editor entry is closed: an unknown operation answers 400 instead of publishing anything
    #[Test]
    public function theEditorEntryHasNoGenericUploadFallback(): void
    {
        $code = $this->getFile('public/index.php');
        $from = strpos($code, 'elseif ($go == 4)');
        $this->assertNotFalse($from, 'The editor entry is gone');
        $body = substr($code, $from, (int)strpos($code, 'elseif ($go == 5)', $from) - $from);
        $this->assertStringContainsString('http_response_code(400)', $body, 'An unknown editor operation no longer answers 400');
        $this->assertStringNotContainsString('upload(', $body, 'The editor entry still reaches a generic upload');
    }

    # A clicked preset beats anything the window produced, and the stored value is a file name, never the address the catalogue writes
    #[Test]
    public function theAvatarAsksForAFileThroughTheOneDoor(): void
    {
        $form = $this->getBody('modules/account/index.php', 'edithome');
        $this->assertStringContainsString('getFileManagerField([', $form, 'The avatar tile carries no door, so the window is reachable from an editor alone again');
        $this->assertStringContainsString("'place' => 'users.avatar'", $form, 'The door of the avatar opens on something other than the place of the avatar');
        $this->assertStringNotContainsString("getHtmlFrag('file-input'", $form, 'The avatar tile still prints a bare file field beside the door');
        $this->assertStringNotContainsString("'url' => ", $form, 'The avatar door is handed an address field, which resolves against no avatar directory');
        $this->assertStringNotContainsString("\$conf['users']['aupload']", $form, 'The form decides the upload right off a configuration key again instead of off the one gate');
        $body = $this->getBody('modules/account/index.php', 'savehome');
        $pre = strpos($body, "getVar('post', 'avatar'");
        $up = strpos($body, 'addUploadedFile(');
        $take = strpos($body, 'getUploadTakenFile(');
        $this->assertNotFalse($pre, 'The preset arm is gone, so a gallery click reaches no arbitration at all');
        $this->assertNotFalse($up, 'The avatar handler no longer publishes an upload at all');
        $this->assertNotFalse($take, 'The avatar handler never resolves a stored file, so a pick from the storage reaches the profile unchecked');
        $this->assertLessThan($up, $pre, 'The upload is read before the preset, so a leftover file beats a gallery click the member just made');
        $this->assertLessThan($take, $up, 'The stored file is read before the upload, so a leftover path would answer for a file the member just chose');
        $this->assertStringNotContainsString('FileManager::getFileOwner(', $body, 'The avatar tests ownership in words of its own beside the one resolver');
        $this->assertStringContainsString('getEditorFileOwner(', $body, 'The avatar writes an owner of its own, so its names and the listing disagree');
        $this->assertStringNotContainsString("\$rule['mod'], \$uid)", $body, 'The owner is the numeric identifier again instead of the token every other place stores');
        $this->assertStringContainsString('checkEditorUploadAccess(', $body, 'The handler decides the upload right beside the one gate that answers it for every other place');
        $this->assertStringNotContainsString("\$conf['users']['aupload']", $body, 'The handler decides the upload right off a configuration key again instead of off the one gate');
    }

    # Member and POST are checked before the token, because a token proves a session and never an identity
    #[Test]
    public function theProfileWriteIsClosedToAVisitorAndToAGet(): void
    {
        $body = $this->getBody('modules/account/index.php', 'savehome');
        $user = strpos($body, 'is_user()');
        $post = strpos($body, 'REQUEST_METHOD');
        $tok = strpos($body, 'checkSitePost(');
        $this->assertNotFalse($user, 'A signed out visitor reaches the profile write, where the member of the row is read off an identity that was never proven');
        $this->assertNotFalse($post, 'The profile write answers a GET, so an address alone changes an account');
        $this->assertNotFalse($tok, 'The profile write asks for no token at all');
        $this->assertLessThan($tok, $user, 'The token is checked before the visitor, so a session with no member behind it reaches further than it should');
        $this->assertLessThan($tok, $post, 'The token is checked before the method, so a GET reaches further than it should');
    }

    # A saved profile says so on the page it returns to, as the password form beside it does
    #[Test]
    public function theProfileWriteSaysItSaved(): void
    {
        $body = $this->getBody('modules/account/index.php', 'savehome');
        $done = "setRedirect(getSeoUrl(['name' => \$conf['name'], 'op' => 'edithome']), false, 302, _SUCCSAVE);";
        $this->assertStringContainsString($done, $body, 'A saved profile returns to its form with no word that it was saved');
    }
}
