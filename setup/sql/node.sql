# Author: Eduard Laas
# 2005 - 2026 SLAED
# License: MIT
# Website: slaed.net
# Compatible: MySQL 8.0.16+ & MariaDB 10.5.2+
# Runs after the Node types exist: a type is not created over rubrics of its name
# A text in braces {_...} outside quotes is a language constant: the installer puts in its value, quoted, in the language of the site

INSERT INTO `{prefix}_categories` VALUES
(1, 'news', {_SETUP_WEB}, {_SETUP_WEBWORLD}, 'globe', '', 0, 1, 2, 0, 0, 0, '0|0', '0|0', '0|0', '0|0', '3|0', '3|0', '3|0'),
(2, 'news', {_SETUP_OURNEWS}, {_SETUP_SITENEWS}, 'newspaper', '', 0, 1, 1, 0, 0, 0, '0|0', '0|0', '0|0', '0|0', '3|0', '3|0', '3|0'),
(3, 'news', {_SETUP_SOFT}, {_SETUP_PCWORLD}, 'pc-display-horizontal', '', 0, 1, 3, 0, 0, 0, '0|0', '0|0', '0|0', '0|0', '3|0', '3|0', '3|0'),
(4, 'files', {_MODULES}, {_SETUP_MOREMODS}, 'puzzle', '', 0, 1, 2, 0, 0, 0, '0|0', '0|0', '0|0', '0|0', '3|0', '3|0', '3|0'),
(5, 'files', {_BLOCKLIST}, {_SETUP_MOREBLKS}, 'grid-3x3-gap', '', 0, 1, 3, 0, 0, 0, '0|0', '0|0', '0|0', '0|0', '3|0', '3|0', '3|0'),
(6, 'files', {_SETUP_GRAPHICS}, {_SETUP_ARTWORK}, 'palette', '', 0, 1, 4, 0, 0, 0, '0|0', '0|0', '0|0', '0|0', '3|0', '3|0', '3|0'),
(7, 'files', {_SETUP_SOFT}, {_SETUP_GOODSOFT}, 'pc-display-horizontal', '', 0, 1, 7, 0, 0, 0, '0|0', '0|0', '0|0', '0|0', '3|0', '3|0', '3|0'),
(8, 'files', {_SETUP_SCRIPTS}, {_SETUP_GOODCODE}, 'code-slash', '', 0, 1, 6, 0, 0, 0, '0|0', '0|0', '0|0', '0|0', '3|0', '3|0', '3|0'),
(10, 'files', {_SETUP_LANGS}, {_SETUP_LANGFILES}, 'translate', '', 0, 1, 5, 0, 0, 0, '0|0', '0|0', '0|0', '0|0', '3|0', '3|0', '3|0'),
(11, 'files', 'SLAED CMS', {_SETUP_LATEST}, 'box-seam', '', 0, 1, 1, 0, 0, 0, '0|0', '0|0', '0|0', '0|0', '3|0', '3|0', '3|0'),
(31, 'docs', {_SETUP_STRUCT}, {_SETUP_HOWWORKS}, 'diagram-3', '', 0, 1, 1, 0, 0, 0, '0|0', '0|0', '0|0', '0|0', '3|0', '3|0', '3|0'),
(33, 'docs', {_INFO}, {_SETUP_ADMTIPS}, 'info-circle', '', 0, 1, 6, 0, 0, 0, '0|0', '0|0', '0|0', '0|0', '3|0', '3|0', '3|0'),
(34, 'docs', {_ADMINMENU}, {_SETUP_PANELMAP}, 'speedometer2', '', 0, 1, 5, 0, 0, 0, '0|0', '0|0', '0|0', '0|0', '3|0', '3|0', '3|0'),
(36, 'faq', {_SETUP_PROJECT}, {_SETUP_ASKPROJ}, 'flag', '', 0, 1, 4, 0, 0, 0, '0|0', '0|0', '0|0', '0|0', '3|0', '3|0', '3|0'),
(38, 'faq', {_SETUP_BASICS}, {_SETUP_ASKMISC}, 'info-circle', '', 0, 1, 1, 0, 0, 0, '0|0', '0|0', '0|0', '0|0', '3|0', '3|0', '3|0'),
(39, 'faq', {_SETUP_FAULTS}, {_SETUP_FIXES}, 'bug', '', 0, 1, 2, 0, 0, 0, '0|0', '0|0', '0|0', '0|0', '3|0', '3|0', '3|0'),
(40, 'faq', {_SETUP_UPDATES}, {_SETUP_NEWFEAT}, 'arrow-repeat', '', 0, 1, 3, 0, 0, 0, '0|0', '0|0', '0|0', '0|0', '3|0', '3|0', '3|0'),
(62, 'docs', {_SETUP_THEMES}, {_SETUP_DESIGN}, 'palette', '', 0, 1, 4, 0, 0, 0, '0|0', '0|0', '0|0', '0|0', '3|0', '3|0', '3|0'),
(63, 'docs', {_BLOCKLIST}, {_SETUP_MAKEBLKS}, 'grid-3x3-gap', '', 0, 1, 3, 0, 0, 0, '0|0', '0|0', '0|0', '0|0', '3|0', '3|0', '3|0'),
(64, 'docs', {_MODULES}, {_SETUP_MAKEMODS}, 'puzzle', '', 0, 1, 2, 0, 0, 0, '0|0', '0|0', '0|0', '0|0', '3|0', '3|0', '3|0');
