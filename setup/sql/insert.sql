# Author: Eduard Laas
# 2005 - 2026 SLAED
# License: MIT
# Website: slaed.net
# Compatible: MySQL 8.0.16+ & MariaDB 10.5.2+
# A text in braces {_...} outside quotes is a language constant: the installer puts in its value, quoted, in the language of the site

INSERT INTO `{prefix}_blocks` VALUES
(1, '', {_SETUP_NAVI}, '', '', 'r', 2, 1, 0, 0, '', 'modules.php', 0, NULL, 'd', 'all', ''),
(2, 'admin', {_ADMINS}, {_SETUP_ADMLINKS}, '', 'r', 3, 1, 0, 0, '', '', 2, NULL, 'd', 'all', ''),
(3, '', {_SETUP_LANGPICK}, '', '', 'r', 1, 1, 0, 0, '', 'languages.php', 0, NULL, 'd', 'all', ''),
(4, 'userbox', {_SETUP_USERBOX}, '', '', 'r', 4, 1, 0, 0, '', '', 1, NULL, 'd', 'all', ''),
(5, '', {_SETUP_USERINFO}, '', '', 'r', 5, 1, 0, 0, '', 'user_info.php', 0, NULL, 'd', 'all', ''),
(6, '', {_SETUP_FORUMFOOT}, '', '', 'r', 6, 1, 0, 0, '', 'forum.php', 0, NULL, 'd', 'infly,', '');

INSERT INTO `{prefix}_categories` VALUES
(77, 'forum', {_SETUP_SITESYS}, '', 'box-seam', '', 0, 1, 1, 2, 2, 2, '0|0', '0|0', '1|0', '1|0', '1|0', '3|0', '3|0'),
(78, 'forum', {_SETUP_WEBMASTER}, '', 'vector-pen', '', 0, 1, 6, 0, 0, 0, '0|0', '0|0', '1|0', '1|0', '1|0', '3|0', '3|0'),
(79, 'forum', {_SETUP_COORD}, '', 'kanban', '', 0, 1, 8, 1, 0, 3, '0|0', '0|0', '1|0', '1|0', '1|0', '3|0', '3|0'),
(80, 'forum', {_SETUP_USAGE}, {_SETUP_ASKSETUP}, 'tools', '', 77, 1, 2, 1, 1, 1, '0|0', '0|0', '1|0', '1|0', '1|0', '3|0', '3|0'),
(81, 'forum', {_MODULES}, {_SETUP_ASKMODS}, 'puzzle', '', 77, 1, 3, 0, 0, 0, '0|0', '0|0', '1|0', '1|0', '1|0', '3|0', '3|0'),
(85, 'forum', {_SETUP_SKINS}, {_SETUP_ASKTHEME}, 'palette', '', 77, 1, 4, 1, 1, 2, '0|0', '0|0', '1|0', '1|0', '1|0', '3|0', '3|0'),
(88, 'forum', {_SETUP_BUGREP}, {_SETUP_FLAWS}, 'bug', '', 77, 1, 5, 0, 0, 0, '0|0', '0|0', '1|0', '1|0', '1|0', '3|0', '3|0'),
(92, 'forum', {_SETUP_SEOCAT}, {_SETUP_SEARCHUP}, 'graph-up-arrow', '', 78, 1, 7, 0, 0, 0, '0|0', '0|0', '1|0', '1|0', '1|0', '3|0', '3|0'),
(95, 'forum', {_SETUP_IDEADEV}, {_SETUP_GROWTH}, 'lightbulb', '', 79, 1, 9, 1, 0, 3, '0|0', '0|0', '1|0', '1|0', '1|0', '3|0', '3|0'),
(97, 'forum', {_SETUP_LOUNGE}, {_SETUP_CHAT}, 'cup-hot', '', 79, 1, 10, 0, 0, 0, '0|0', '0|0', '1|0', '1|0', '1|0', '3|0', '3|0'),
(98, 'forum', {_SETUP_ARCHIVE}, {_SETUP_BIN}, 'archive', '', 79, 1, 11, 0, 0, 0, '3|0', '3|0', '3|0', '3|0', '3|0', '3|0', '3|0');

INSERT INTO `{prefix}_forum` VALUES
(1, 0, 80, 0, 'SLAED', {_SETUP_FIRST_TITLE}, NOW() - INTERVAL 72 HOUR, {_SETUP_FIRST_BODY}, '', 1, 0, 0, 0, '127.0.0.1', 0, 'Support', 4, NOW() - INTERVAL 70 HOUR, 0, '', NULL, 3),
(2, 0, 85, 0, 'SLAED', {_SETUP_LOOK_TITLE}, NOW() - INTERVAL 48 HOUR, {_SETUP_LOOK_BODY}, '', 1, 0, 0, 0, '127.0.0.1', 0, 'Support', 5, NOW() - INTERVAL 46 HOUR, 0, '', NULL, 3),
(3, 0, 95, 0, 'SLAED', {_SETUP_IDEA_TITLE}, NOW() - INTERVAL 24 HOUR, {_SETUP_IDEA_BODY}, '', 0, 0, 0, 0, '127.0.0.1', 0, 'SLAED', 0, NOW() - INTERVAL 24 HOUR, 0, '', NULL, 3),
(4, 1, 80, 0, 'Support', {_SETUP_FIRST_TITLE}, NOW() - INTERVAL 70 HOUR, {_SETUP_FIRST_REPLY}, '', 0, 0, 0, 0, '127.0.0.1', 0, 'Support', 0, NOW() - INTERVAL 70 HOUR, 0, '', NULL, 3),
(5, 2, 85, 0, 'Support', {_SETUP_LOOK_TITLE}, NOW() - INTERVAL 46 HOUR, {_SETUP_LOOK_REPLY}, '', 0, 0, 0, 0, '127.0.0.1', 0, 'Support', 0, NOW() - INTERVAL 46 HOUR, 0, '', NULL, 3);
