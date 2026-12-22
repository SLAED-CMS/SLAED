<?php

declare(strict_types=1);

namespace Tests\Unit;

use PHPUnit\Framework\Attributes\Test;
use PHPUnit\Framework\TestCase;

# Every section of the panel, every module and every block opened once over real requests, driven by tests/Support/route_probe.php sweep; the lists come from the tree
final class ScreenSweepTest extends TestCase
{
    # The raw answer of the probe run, kept before any assertion so a failed probe is not started again by the next test
    private static string $out = '';

    # Run the probe once in its sweep mode and answer what the pages returned
    private function getRun(): array
    {
        $script = dirname(__DIR__).'/Support/route_probe.php';
        $work = str_replace('\\', '/', sys_get_temp_dir()).'/slaed_sweep_route';
        if (self::$out === '') self::$out = (string)shell_exec(escapeshellarg(PHP_BINARY).' '.escapeshellarg($script).' '.escapeshellarg($work).' sweep 2>&1');
        $data = json_decode(self::$out, true);
        $this->assertIsArray($data, 'The probe did not return JSON: '.substr(self::$out, 0, 600));
        $this->assertSame('', $data['error'], 'The probe failed');
        $this->assertTrue($data['clean'], 'The probe left a disposable database on the server');
        return $data['runs']['sweep'];
    }

    # No page of the sweep writes a PHP or an SQL error, and the failure names the page and the line
    #[Test]
    public function noScreenWritesAnError(): void
    {
        $this->assertSame([], $this->getRun()['bad']);
    }

    # The front page and the help of every section answer whole; another reading operation may turn back or find no record, but never breaks
    #[Test]
    public function everySectionOfThePanelOpens(): void
    {
        $panel = $this->getRun()['panel'];
        $this->assertGreaterThan(25, count($panel), 'The sweep lost the sections of the panel');
        foreach ($panel as $name => $list) {
            foreach (['', 'info'] as $op) $this->assertSame([200, true], $list[$op] ?? null, 'The section '.$name.' does not open its page "'.$op.'"');
            foreach ($list as $op => [$code]) $this->assertContains($code, [200, 302, 404], 'The operation '.$op.' of '.$name.' answered '.$code);
        }
    }

    # Every module answers its front page to a guest and to a member; master has no page of its own and node answers under the names of its types
    #[Test]
    public function everyModuleOpens(): void
    {
        foreach ($this->getRun()['site'] as $name => $codes) {
            $want = in_array($name, ['master', 'node'], true) ? 404 : 200;
            $this->assertSame([$want, $want], $codes, 'The module '.$name.' does not answer its front page');
        }
    }

    # Every file of blocks/ draws its block for a guest, a member and an administrator; the block of materials without a type is named to the administrator alone
    #[Test]
    public function everyBlockIsDrawn(): void
    {
        foreach ($this->getRun()['blocks'] as $name => $seen) {
            $this->assertSame(($name === 'node') ? [false, false, true] : [true, true, true], $seen, 'The block '.$name.' is not drawn');
        }
    }
}
