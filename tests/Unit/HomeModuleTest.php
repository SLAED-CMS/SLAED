<?php

declare(strict_types=1);

namespace Tests\Unit;

use PHPUnit\Framework\Attributes\Test;
use PHPUnit\Framework\TestCase;

# The home page over real requests, driven by tests/Support/route_probe.php home: the access of its module, the random choice among several, the canonical of a list
final class HomeModuleTest extends TestCase
{
    # The raw answer of the probe run, kept before any assertion so a failed probe is not started again by the next test
    private static array $outs = [];

    private static array $probe = [];

    # Run the probe once in its home mode and memoize the run; the requests may write no PHP and no SQL error
    private function getRun(): array
    {
        if (self::$probe === []) {
            $script = dirname(__DIR__).'/Support/route_probe.php';
            $work = str_replace('\\', '/', sys_get_temp_dir()).'/slaed_home_route';
            $out = self::$outs[__FUNCTION__] ??= (string)shell_exec(escapeshellarg(PHP_BINARY).' '.escapeshellarg($script).' '.escapeshellarg($work).' home 2>&1');
            $data = json_decode($out, true);
            $this->assertIsArray($data, 'The probe did not return JSON: '.substr($out, 0, 600));
            $this->assertSame('', $data['error'], 'The probe failed');
            $this->assertTrue($data['clean'], 'The probe left a disposable database on the server');
            $this->assertSame([], $data['logs']['error_php.log'], 'The requests wrote PHP errors');
            $this->assertSame([], $data['logs']['error_sql.log'], 'The requests wrote SQL errors');
            self::$probe = $data['runs']['home'];
        }
        return self::$probe;
    }

    # A module for users on the home page refuses a guest with 403 and opens to a member, as its own address does
    #[Test]
    public function aUsersModuleRefusesAGuest(): void
    {
        $this->assertSame([[403, false], [200, true]], $this->getRun()['users'], 'The home page drew a module for users to a guest or refused a member');
    }

    # A switched-off module on the home page is not found for a guest and still opens to an administrator
    #[Test]
    public function anOffModuleIsNotFound(): void
    {
        $this->assertSame([[404, false], [200, true]], $this->getRun()['off'], 'The home page drew a switched-off module to a guest or hid it from an administrator');
    }

    # Of several marked modules the home page draws only those the visitor may open, and each of them in turn
    #[Test]
    public function severalModulesTakeTurns(): void
    {
        $run = $this->getRun();
        $this->assertSame(array_fill(0, 6, [200, false]), $run['skip'], 'The home page drew a closed module beside an open one');
        $this->assertSame([true, true], $run['random'], 'The home page did not draw each of two open modules in 24 requests');
    }

    # A list names the home page as its canonical only while its type is the one module of the home page
    #[Test]
    public function aListPointsHomeWhileAlone(): void
    {
        $this->assertSame([true, false], $this->getRun()['canon'], 'The canonical of a list ignored the modules beside it on the home page');
    }
}
