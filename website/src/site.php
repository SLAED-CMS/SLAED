<?php
# Author: Eduard Laas
# 2005 - 2026 SLAED
# License: MIT
# Website: slaed.net

# The documentation site: its address, the release it describes, the order of its pages and the contents of its footer
return [
    'name' => 'SLAED CMS Documentation',
    'short' => 'SLAED CMS Docs',
    'langs' => [
        'en' => ['base' => 'https://slaed.info', 'locale' => 'en_US', 'name' => 'English'],
        'de' => ['base' => 'https://slaed.de', 'locale' => 'de_DE', 'name' => 'Deutsch'],
    ],
    'version' => '8.0.0',
    'code' => 'Phoenix',
    'stage' => 'Open alpha',
    'repo' => 'https://github.com/SLAED-CMS/SLAED',
    'edit' => 'https://github.com/SLAED-CMS/SLAED/blob/master/website/src/pages/',
    'talk' => 'https://github.com/SLAED-CMS/SLAED/discussions',
    'report' => ['https://github.com/SLAED-CMS/SLAED/security/advisories/new', 'mailto:info@slaed.net'],
    'zip' => 'https://slaed.net/slaed-8.0.0.zip',
    'social' => '/assets/img/social.jpg',
    'top' => ['installation', 'requirements', 'upgrade', 'first-steps', 'admin-guide', 'creating-modules'],
    'groups' => [
        [
            'title' => 'Get started',
            'icon' => 'rocket-takeoff',
            'social' => '/assets/img/social-start.jpg',
            'pages' => [
                'index', 'requirements', 'installation', 'web-server', 'first-steps', 'upgrade', 'moving', 'troubleshooting', 'features',
                'under-the-hood',
            ],
        ],
        [
            'title' => 'Admin panel',
            'icon' => 'window-sidebar',
            'social' => '/assets/img/social-panel.jpg',
            'parts' => [
                'Site' => [
                    'admin-guide', 'configuration', 'site-builder', 'look-and-branding', 'blocks', 'modules', 'categories', 'additional-fields',
                    'language-editor',
                ],
                'People' => [
                    'users', 'user-groups', 'administrators', 'personal-data', 'comments', 'ratings', 'favorites', 'private-messages', 'mail',
                ],
                'Maintenance' => ['security', 'scheduler', 'database', 'logs', 'monitoring', 'statistics', 'file-manager'],
            ],
        ],
        [
            'title' => 'Content',
            'icon' => 'collection',
            'social' => '/assets/img/social-content.jpg',
            'pages' => ['content', 'ready-types', 'content-extensions', 'writing', 'forum', 'surveys', 'site-search', 'rss', 'sitemap', 'feedback'],
        ],
        [
            'title' => 'Developers',
            'icon' => 'code-slash',
            'social' => '/assets/img/social-code.jpg',
            'parts' => [
                'Core' => ['architecture', 'core-functions', 'database-api', 'security-api', 'rest-api', 'performance'],
                'Modules' => ['creating-modules', 'admin-api', 'block-development', 'content-types'],
                'Themes' => [
                    'templates', 'template-api', 'template-reference', 'page-rendering', 'custom-themes', 'builder-sections', 'design-tokens',
                    'accessibility',
                ],
            ],
        ],
        [
            'title' => 'About',
            'icon' => 'info-circle',
            'social' => '/assets/img/social-about.jpg',
            'pages' => ['support', 'security-policy', 'eduard-laas', 'privacy-policy'],
        ],
    ],
    'extra' => ['search', '404'],
    'foot' => [
        ['title' => 'Get started', 'links' => ['requirements', 'installation', 'web-server', 'first-steps', 'upgrade', 'features']],
        ['title' => 'Admin panel', 'links' => ['admin-guide', 'configuration', 'site-builder', 'modules', 'users', 'security']],
        ['title' => 'Content', 'links' => ['content', 'writing', 'forum', 'surveys', 'site-search', 'feedback']],
        [
            'title' => 'Developers',
            'links' => ['architecture', 'creating-modules', 'templates', 'custom-themes', 'core-functions', 'rest-api'],
        ],
        [
            'title' => 'About',
            'links' => [
                ['label' => 'slaed.net', 'url' => 'https://slaed.net/'],
                ['label' => 'Demo', 'url' => 'https://demo.slaed.info/'],
                'support', 'security-policy', 'eduard-laas', 'privacy-policy',
            ],
        ],
    ],
    'community' => [
        ['label' => 'GitHub', 'url' => 'https://github.com/SLAED-CMS/SLAED', 'icon' => 'github'],
        ['label' => 'GitHub Discussions', 'url' => 'https://github.com/SLAED-CMS/SLAED/discussions', 'icon' => 'chat-dots'],
        ['label' => 'YouTube', 'url' => 'https://www.youtube.com/@SLAED-CMS', 'icon' => 'youtube'],
        ['label' => 'X', 'url' => 'https://x.com/slaed_cms', 'icon' => 'twitter-x'],
    ],
    'tech' => [
        'php' => ['title' => 'PHP', 'url' => 'https://www.php.net/'],
        'mysql' => ['title' => 'MySQL / MariaDB', 'url' => 'https://mariadb.org/'],
        'htmx' => ['title' => 'htmx', 'url' => 'https://htmx.org/'],
        'html5' => ['title' => 'HTML5', 'url' => 'https://developer.mozilla.org/en-US/docs/Web/HTML'],
        'css' => ['title' => 'CSS3', 'url' => 'https://developer.mozilla.org/en-US/docs/Web/CSS'],
        'javascript' => ['title' => 'JavaScript', 'url' => 'https://developer.mozilla.org/en-US/docs/Web/JavaScript'],
    ],
];
