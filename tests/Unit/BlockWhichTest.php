<?php

declare(strict_types=1);

namespace Tests\Unit;

use PHPUnit\Framework\Attributes\Test;
use PHPUnit\Framework\TestCase;

# The marks of a block form as _blocks.which stores them and as the columns of the site read them back
final class BlockWhichTest extends TestCase
{
    # Lift the writer out of core/admin.php and the reader out of core/system.php by name: both files need a request and cannot be required from CLI
    public static function setUpBeforeClass(): void
    {
        foreach (['getBlockWhich' => 'core/admin.php', 'isBlockShown' => 'core/system.php'] as $name => $file) {
            if (function_exists($name)) continue;
            $code = (string)file_get_contents(dirname(__DIR__, 2).'/'.$file);
            $from = strpos($code, 'function '.$name.'(');
            $to = ($from === false) ? false : strpos($code, "\n}\n", $from);
            if ($from === false || $to === false) throw new \RuntimeException($name.'() is gone from '.$file);
            eval(substr($code, $from, $to - $from + 3));
        }
    }

    # Whether a block with these marks stands in its column on the home page and on the page of a module
    private function getShown(array $marks): array
    {
        $where = explode(',', getBlockWhich($marks));
        $out = [];
        foreach (['home' => [1, 'news'], 'news' => [0, 'news'], 'forum' => [0, 'forum']] as $key => [$home, $name]) {
            [$GLOBALS['home'], $GLOBALS['name']] = [$home, $name];
            $out[$key] = isBlockShown($where);
        }
        return $out;
    }

    # "Home" beside "All modules" adds nothing: the block stays on every page, as "All modules" alone leaves it
    #[Test]
    public function homeBesideAllStaysEverywhere(): void
    {
        $this->assertSame('all', getBlockWhich(['ihome', 'all']));
        $this->assertSame(['home' => true, 'news' => true, 'forum' => true], $this->getShown(['ihome', 'all']));
    }

    # A free block is put by its tag alone, so no other mark may bring it back into its column
    #[Test]
    public function freeBlockLeavesItsColumn(): void
    {
        $this->assertSame('infly,', getBlockWhich(['ihome', 'infly']));
        $this->assertSame(['home' => false, 'news' => false, 'forum' => false], $this->getShown(['ihome', 'infly']));
        $this->assertSame(['home' => false, 'news' => false, 'forum' => false], $this->getShown(['ihome', 'news', 'infly', 'flyfix']));
    }

    # The fixed free block keeps its pages behind the leading mark, the home page first among them
    #[Test]
    public function fixedFreeBlockKeepsItsPages(): void
    {
        $where = explode(',', getBlockWhich(['ihome', 'news', 'infly', 'flyfix']));
        $this->assertSame('infly', $where[0]);
        $rest = array_values(array_diff($where, ['infly']));
        [$GLOBALS['home'], $GLOBALS['name']] = [1, 'news'];
        $this->assertTrue(isBlockShown($rest), 'The fixed free block lost the home page');
        [$GLOBALS['home'], $GLOBALS['name']] = [0, 'forum'];
        $this->assertFalse(isBlockShown($rest), 'The fixed free block reached a page that is not marked');
    }

    # The marks that were right stay as they were: the home page with its pages, the home page alone, the denial
    #[Test]
    public function otherMarksReadAsBefore(): void
    {
        $this->assertSame(['home' => true, 'news' => true, 'forum' => false], $this->getShown(['ihome', 'news']));
        $this->assertSame(['home' => true, 'news' => false, 'forum' => false], $this->getShown(['home']));
        $this->assertSame(['home' => false, 'news' => true, 'forum' => true], $this->getShown(['home', 'otricanie']));
        $this->assertSame(['home' => false, 'news' => true, 'forum' => false], $this->getShown(['news']));
    }
}
