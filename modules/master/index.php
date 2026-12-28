<?php
# Author: Eduard Laas
# 2005 - 2027 SLAED
# License: MIT
# Website: slaed.net

if (!defined('MODULE_FILE')) {
    header('Location: ../../index.php');
    exit;
}

# The master has no page of the site: sites reach it through the API only, and the owner through the panel
setError(404);
