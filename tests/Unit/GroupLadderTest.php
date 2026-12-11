<?php

declare(strict_types=1);

namespace Tests\Unit;

use PHPUnit\Framework\Attributes\Test;
use PHPUnit\Framework\TestCase;

# The groups by points over real requests, driven by tests/Support/route_probe.php ladder: StepZero of the threshold 0 paints #111111, StepTen of 10 #222222, SpecClub #333333
final class GroupLadderTest extends TestCase
{
    # The raw answer of the probe run, kept before any assertion so a failed probe is not started again by the next test
    private static array $outs = [];

    private static array $probe = [];

    # Run the probe once in its ladder mode and memoize the run; the requests may write no PHP and no SQL error
    private function getRun(): array
    {
        if (self::$probe === []) {
            $script = dirname(__DIR__).'/Support/route_probe.php';
            $work = str_replace('\\', '/', sys_get_temp_dir()).'/slaed_ladder_route';
            $out = self::$outs[__FUNCTION__] ??= (string)shell_exec(escapeshellarg(PHP_BINARY).' '.escapeshellarg($script).' '.escapeshellarg($work).' ladder 2>&1');
            $data = json_decode($out, true);
            $this->assertIsArray($data, 'The probe did not return JSON: '.substr($out, 0, 600));
            $this->assertSame('', $data['error'], 'The probe failed');
            $this->assertTrue($data['clean'], 'The probe left a disposable database on the server');
            $this->assertSame([], $data['logs']['error_php.log'], 'The requests wrote PHP errors');
            $this->assertSame([], $data['logs']['error_sql.log'], 'The requests wrote SQL errors');
            self::$probe = $data['runs']['ladder'];
        }
        return self::$probe;
    }

    # A member with 0 points stands on no step of the threshold 0: no ring, rank or group of it in the list, the look Steps, the forum and the block of the user
    #[Test]
    public function zeroPointsStandOnNoStep(): void
    {
        $on = $this->getRun()['on'];
        $this->assertSame(['#222222', '#333333'], $on['list'][0], 'The list of members painted a member with 0 points with the step of the threshold 0');
        $this->assertSame(303, $this->getRun()['view'], 'The look Steps was not stored');
        $this->assertSame(['3', '0'], $on['steps'], 'The look Steps put a member with 0 points on the step of the threshold 0');
        $this->assertSame([['#222222', '#333333'], [false, true, true]], $on['topic'], 'The forum gave a member with 0 points the step of the threshold 0');
        $this->assertSame(['', '#222222', '#333333'], $on['block'], 'The block of the user gave a member with 0 points the step of the threshold 0');
    }

    # The way of a member with 0 points leads to the step of the threshold 0, which the first point reaches
    #[Test]
    public function zeroPointsLeadToTheFirstStep(): void
    {
        $this->assertSame([true, 0], $this->getRun()['on']['mine'], 'The window of the place named a step above the first one as the next');
    }

    # A mailing to a step of the threshold 0 reaches the members who have points, not those with 0
    #[Test]
    public function mailingToAStepSkipsZeroPoints(): void
    {
        $this->assertSame([1, 1], $this->getRun()['audience'], 'The audience of a step counts members with 0 points');
    }

    # With points on the ladder is there: its names and tiles, the look Steps, the page of a step, and the step of an author in comments and messages
    #[Test]
    public function pointsOnShowTheLadder(): void
    {
        $on = $this->getRun()['on'];
        $this->assertSame([[true, true, true], true, 200], array_slice($on['list'], 1), 'The list of members lost its ladder while points are on');
        $this->assertSame([['#222222', '#333333'], [false, true, true]], $on['news'], 'The comments lost the step of an author while points are on');
        $this->assertTrue($on['card'], 'The card of a recipient lost the step while points are on');
        $this->assertSame([['#222222'], [false, true, false]], $on['pane'], 'The pane of a message lost the step of the sender while points are on');
    }

    # With points off /users keeps no ladder: no step names, no look Steps, no page of a step and no window of the place
    #[Test]
    public function pointsOffHideTheLadder(): void
    {
        $off = $this->getRun()['off'];
        $this->assertSame([['#333333'], [false, false, true], false, 404], $off['list'], 'The list of members kept the ladder with points off');
        $this->assertSame([], $off['steps'], 'The look Steps stayed with points off');
        $this->assertSame([], $off['mine'], 'The window of the place stayed with points off');
    }

    # With points off only the special groups show beside an author: forum, comments, the block of the user, the card and the pane of private messages
    #[Test]
    public function pointsOffLeaveSpecialGroups(): void
    {
        $off = $this->getRun()['off'];
        $this->assertSame([['#333333'], [false, false, true]], $off['topic'], 'The forum showed a step with points off');
        $this->assertSame([['#333333'], [false, false, true]], $off['news'], 'The comments showed a step with points off');
        $this->assertSame(['', '', '#333333'], $off['block'], 'The block of the user showed a step with points off');
        $this->assertFalse($off['card'], 'The card of a recipient showed a step with points off');
        $this->assertSame([[], [false, false, false]], $off['pane'], 'The pane of a message showed a step with points off');
    }

    # A waiting topic approved from the moderator bar earns its author the points of a publication once, as an approval through the full edit does
    #[Test]
    public function moderatorBarAwardsTheTopic(): void
    {
        $run = $this->getRun();
        $won = [[['publish', 'forum.topic', 'topic:811', 10]], 10, 3];
        $this->assertSame([true, 303, $won], $run['bar'], 'The moderator bar opened a waiting topic without the points of its author');
        $this->assertSame([303, $won], $run['again'], 'A second approval of the same topic changed the points');
    }
}
