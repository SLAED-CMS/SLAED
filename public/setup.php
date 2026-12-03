<?php
# Author: Eduard Laas
# 2005 - 2026 SLAED
# License: MIT
# Website: slaed.net

define('SETUP_FILE', true);
# The installer in the document root: the project is the folder above it; a test or a tool may name both folders first
if (!defined('BASE_DIR')) define('BASE_DIR', str_replace('\\', '/', dirname(__DIR__)));
if (!defined('PUBLIC_DIR')) define('PUBLIC_DIR', str_replace('\\', '/', __DIR__));
require_once BASE_DIR.'/core/gate.php';
if (($sgfile = getSiteGate()) !== '') require $sgfile;
checkSiteGate();
# The installer itself lives in setup/ beside core/, out of the document root; an entry left without its folder answers 404
if (!is_file(BASE_DIR.'/setup/index.php')) http_response_code(404);
else require BASE_DIR.'/setup/index.php';
