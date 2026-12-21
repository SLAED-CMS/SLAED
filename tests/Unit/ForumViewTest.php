<?php

declare(strict_types=1);

namespace Tests\Unit;

use PHPUnit\Framework\Attributes\Test;
use PHPUnit\Framework\TestCase;

# The topic page, a moderator's save of a reply and a closed category of the forum over real requests, driven by tests/Support/route_probe.php forum
final class ForumViewTest extends TestCase
{
    # The raw answer of each probe run, kept before any assertion so a failed probe is not started again by the next test
    private static array $outs = [];

    private static array $probe = [];

    # Run tests/Support/route_probe.php forum once and memoize it; the routes may write no PHP and no SQL error
    private function getRun(): array
    {
        if (self::$probe === []) {
            $script = dirname(__DIR__).'/Support/route_probe.php';
            $work = str_replace('\\', '/', sys_get_temp_dir()).'/slaed_forum_route';
            $out = self::$outs[__FUNCTION__] ??= (string)shell_exec(escapeshellarg(PHP_BINARY).' '.escapeshellarg($script).' '.escapeshellarg($work).' forum 2>&1');
            $data = json_decode($out, true);
            $this->assertIsArray($data, 'The probe did not return JSON: '.substr($out, 0, 600));
            $this->assertSame('', $data['error'], 'The probe failed');
            $this->assertTrue($data['clean'], 'The probe left a disposable database on the server');
            $this->assertSame(['error_php.log' => [], 'error_sql.log' => []], $data['logs'], 'The routes wrote PHP or SQL errors');
            self::$probe = $data['runs']['forum'];
        }
        return self::$probe;
    }

    # The first row of the list is the newest reply when the posts run from new to old, and it never stands for the topic: its status 1 is the one of a hidden topic
    #[Test]
    public function aTopicWithAReplyAnswersAGuestFromNewToOld(): void
    {
        $this->assertSame(200, $this->getRun()['desc'][0], 'A topic with a reply is lost to a guest when the posts run from new to old');
    }

    # A reply stored earlier than its topic leads the list from old to new, as after a save that moved its time, and the topic still answers
    #[Test]
    public function aTopicWithAnEarlierReplyAnswersAGuestInBothOrders(): void
    {
        $run = $this->getRun();
        $this->assertSame([200, 200, 200], [$run['asc'][0], $run['asc'][1], $run['desc'][1]], 'A reply older than its topic hides the topic from a guest');
    }

    # The status and the time are those of the topic itself: a hidden topic and one still to come stay 404 for a guest whatever their replies hold, and open to a moderator
    #[Test]
    public function aHiddenTopicStaysHiddenBehindItsReplies(): void
    {
        $run = $this->getRun();
        foreach (['asc', 'desc'] as $key) {
            $this->assertSame([404, 200, 404, 200], array_slice($run[$key], 2, 4), 'A hidden or a coming topic answers by the status of a reply, order '.$key);
            $this->assertSame([403, 200], array_slice($run[$key], 6, 2), 'A topic of a closed category does not answer 403 to a guest and 200 to a member, order '.$key);
        }
    }

    # The form shows the time to the minute; a save that sends it back as shown keeps the stored seconds, so a reply of the minute of its topic never moves before it
    #[Test]
    public function aModeratorSaveLeavesAnUntouchedTime(): void
    {
        $run = $this->getRun()['edit'];
        $this->assertSame([true, '2026-01-05 10:00', 303], array_slice($run, 0, 3), 'The form of the moderator did not open or the save was refused');
        $this->assertSame(['2026-01-05 10:00:45', 'Text of 752 edited'], $run[3], 'A save of the text moved the time the moderator did not touch');
        $this->assertSame(200, $run[4], 'The topic is lost to a guest after a moderator saved its reply');
    }

    # A time the moderator did change is stored as sent
    #[Test]
    public function aModeratorSaveStoresAChangedTime(): void
    {
        $this->assertSame([303, ['2026-01-06 11:11:00', 'Text of 752 moved']], $this->getRun()['moved']);
    }

    # A reply is stored and mails the author of the topic; the next one inside the 30 seconds is refused in words with its text kept, while an edit of the first never waits
    #[Test]
    public function aSecondReplyInsideTheIntervalIsRefused(): void
    {
        $run = $this->getRun()['pace'];
        $this->assertSame([303, 1, 1, false], $run['first'], 'the first reply was not stored, or the author of the topic got no letter');
        $this->assertSame([200, 1, 1, true], $run['second'], 'a reply inside the interval was stored, or the form lost its text');
        $this->assertSame([303, 'Pace one edited'], $run['edit'], 'an edit waited for the interval of a new post');
    }

    # With the interval off the next reply is stored at once, and the topic that mailed its author within the hour sends no second letter
    #[Test]
    public function aTopicMailsItsAuthorOnceAnHour(): void
    {
        $this->assertSame([303, 2, 1, false], $this->getRun()['pace']['third']);
    }

    # The right of a category to moderate is the whole right: a member of its group reads the held topic, sees it in the list and replies where others only read
    #[Test]
    public function aGroupModeratorHoldsTheWholeRight(): void
    {
        $run = $this->getRun()['group'];
        $this->assertSame([404, 404, 200], $run['held'], 'A held topic answers a guest, a member and a moderator of the group');
        $this->assertSame([false, true], $run['list'], 'The list of the category shows the held topic to a member or hides it from the moderator');
        $this->assertSame([0, 1], $run['shut'], 'A topic open only for reading took the reply of a member or refused the one of the moderator');
    }

    # Outside the pages of the forum the right is the same: the search finds a closed topic, the block of recent topics lists a held one, a vote and a favorite reach them
    #[Test]
    public function aGroupModeratorKeepsTheRightOutsideTheForum(): void
    {
        $run = $this->getRun()['group'];
        $this->assertSame([false, true, false], $run['find'], 'The search shows a closed topic to a member, hides it from the moderator, or shows a held one');
        $this->assertSame([false, true], $run['recent'], 'The block of recent topics shows a held topic to a member or hides it from the moderator');
        $this->assertSame([[true, 404, 0], [true, 200, 1]], $run['rate'], 'A vote for a held topic was taken from a member or refused to the moderator');
        $this->assertSame([[200, 0], [200, 1], true], $run['keep'], 'A closed topic became a favorite of a member, or not of the moderator, or is missing in the list');
        $this->assertSame([false, true], $run['tile'], 'The tile of a closed section links it for a member or not for the moderator');
    }

    # A reply held for review mails nobody; the letter to the author of the topic leaves when a moderator opens the reply, by the list action and by the save of the form
    #[Test]
    public function aHeldReplyMailsTheAuthorOnApproval(): void
    {
        $run = $this->getRun()['group'];
        $this->assertSame([1, 0, 0], $run['wait'], 'A held reply was not stored hidden, or it mailed the author of the topic');
        $this->assertSame([1, 1], $run['move'], 'The approval by the list action did not open the reply or did not mail the author');
        $this->assertSame(1, $run['paid'], 'The approval by the list action gave the author of the reply no points for it');
        $this->assertSame([1, 2], $run['save'], 'The approval by the form did not open the reply or did not mail the author of its topic');
    }

    # A category closed to a guest answers 403 and its page carries the name nowhere, while a member reads it
    #[Test]
    public function aClosedCategoryAnswers403WithoutItsName(): void
    {
        $this->assertSame([403, false, 200, true], $this->getRun()['sealed']);
    }

    # The form of a new topic, of a reply and of an edit in such a category answers a guest 403 without the name too; an open category keeps its page of refusal
    #[Test]
    public function theFormsOfAClosedCategoryAnswer403WithoutItsName(): void
    {
        $this->assertSame([[403, 403, 403], [false, false, false], 200, true, 200], $this->getRun()['forms']);
    }
}
