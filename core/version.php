<?php
# Author: Eduard Laas
# 2005 - 2026 SLAED
# License: MIT
# Website: slaed.net

# The version of the code, strictly X.Y.Z, and its code name, read before the core; a release is built only from a tag of this version
define('SL_VERSION', '8.0.0');
define('SL_CODENAME', 'Phoenix');

# The start of the agent of every request the CMS sends, its purpose follows in brackets: SLAED/8.0.0 (Scheduler); a site counts no such request
define('SL_AGENT', 'SLAED/'.SL_VERSION);
