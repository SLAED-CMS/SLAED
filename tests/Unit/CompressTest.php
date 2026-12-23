<?php

declare(strict_types=1);

namespace Tests\Unit;

use PHPUnit\Framework\Attributes\DataProvider;
use PHPUnit\Framework\Attributes\Test;
use PHPUnit\Framework\TestCase;

# The answer of addCompress(): its callers delete a source on it, so an archive that was not written has to be a failure
final class CompressTest extends TestCase
{
    # The raw answer of the probe, kept before any assertion so a failed probe is not started again by the next test
    private static ?string $outs = null;

    private static string $dir = '';

    # Run the probe once for the class and decode its report
    private function getProbe(): array
    {
        if (self::$outs === null) {
            self::$dir = str_replace('\\', '/', sys_get_temp_dir()).'/slaed_compress_'.bin2hex(random_bytes(4));
            $script = dirname(__DIR__).'/Support/compress_probe.php';
            self::$outs = (string)shell_exec(escapeshellarg(PHP_BINARY).' '.escapeshellarg($script).' '.escapeshellarg(self::$dir).' 2>&1');
        }
        $data = json_decode(self::$outs, true);
        $this->assertIsArray($data, 'Probe did not return JSON: '.self::$outs);
        return $data;
    }

    # Remove the scratch folder of the probe
    public static function tearDownAfterClass(): void
    {
        $drop = static function (string $dir) use (&$drop): void {
            if (!is_dir($dir)) return;
            foreach (scandir($dir) ?: [] as $name) {
                if ($name === '.' || $name === '..') continue;
                is_dir($dir.'/'.$name) ? $drop($dir.'/'.$name) : unlink($dir.'/'.$name);
            }
            rmdir($dir);
        };
        $drop(self::$dir);
    }

    # The three formats of the function
    public static function getModeList(): array
    {
        return ['zip' => ['zip'], 'gz' => ['gz'], 'bz2' => ['bz2']];
    }

    # A small source reaches the disk only when the archive is closed, a large one while it is written
    #[Test]
    #[DataProvider('getModeList')]
    public function aRefusedArchiveKeepsItsSource(string $mode): void
    {
        $data = $this->getProbe();
        if (!$data['caps'][$mode]) $this->markTestSkipped('This PHP has no '.$mode);
        foreach ($data['refuse'][$mode] as $size => $row) {
            if ($row['skip']) $this->markTestSkipped('This system offers no file that opens and refuses a write');
            $this->assertFalse($row['done'], $mode.' of '.$size.' bytes answered success without an archive');
            $this->assertTrue($row['kept'], $mode.' of '.$size.' bytes deleted or changed the source of a failed archive');
            $this->assertFalse($row['left'], $mode.' of '.$size.' bytes left a broken archive');
            $this->assertSame($row['want'], $row['log'], $mode.' of '.$size.' bytes did not log the refused write once');
        }
    }

    # A written archive gives its source back, and only a call that asks for it deletes the source
    #[Test]
    #[DataProvider('getModeList')]
    public function aWrittenArchiveHoldsItsSource(string $mode): void
    {
        $data = $this->getProbe();
        if (!$data['caps'][$mode]) $this->markTestSkipped('This PHP has no '.$mode);
        foreach ($data['pack'][$mode] as $key => $row) {
            $this->assertSame(['done' => true, 'kept' => str_ends_with($key, 'keep'), 'same' => true], $row, $mode.' of '.$key);
        }
    }
}
