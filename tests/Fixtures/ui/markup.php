<?php
# Author: Eduard Laas
# 2005 - 2026 SLAED
# License: MIT
# Website: slaed.net

# A fixture for the markup scan: one class attribute folded out of two tokens and one inline style
# Three strings here only look like markup - a regular expression, a feed element and a sentence

# The split div is meant to fold into markup, while the regex, the feed element and the class word are not
function getFixtureRow(string $name): string {
    $html = '<di'.'v class="sl-row">'.$name.'</div>';
    $find = '#<script\b[^>]*>#is';
    $feed = '<url><loc>'.$name.'</loc></url>';
    $word = 'a class of its own';
    return $html.$find.$feed.$word;
}

# One inline style and one tag for the markup scan to count
function getFixtureCell(string $name): string {
    return '<td style="width:40px">'.$name.'</td>';
}
