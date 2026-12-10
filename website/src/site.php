<?php
# Author: Eduard Laas
# 2005 - 2026 SLAED
# License: MIT
# Website: slaed.net

# The documentation site: its address, the release it describes, the order of its pages and the links of its footer
return [
    'name' => 'SLAED CMS Documentation',
    'short' => 'SLAED CMS Docs',
    'base' => 'https://slaed.info',
    'version' => '8.0.0',
    'code' => 'Phoenix',
    'stage' => 'Open alpha',
    'repo' => 'https://github.com/SLAED-CMS/SLAED',
    'edit' => 'https://github.com/SLAED-CMS/SLAED/blob/master/website/src/pages/',
    'talk' => 'https://github.com/SLAED-CMS/SLAED/discussions',
    'zip' => 'https://slaed.net/slaed-8.0.0.zip',
    'social' => '/assets/img/social.png',
    'top' => ['installation', 'requirements', 'upgrade', 'first-steps', 'admin-guide', 'creating-modules'],
    'groups' => [
        [
            'title' => 'Get started',
            'icon' => 'rocket-takeoff',
            'pages' => ['index', 'requirements', 'installation', 'web-server', 'first-steps', 'upgrade', 'features'],
        ],
        [
            'title' => 'Admin panel',
            'icon' => 'window-sidebar',
            'pages' => [
                'admin-guide', 'configuration', 'site-builder', 'blocks', 'modules', 'categories', 'users', 'user-groups',
                'administrators', 'security', 'comments', 'ratings', 'favorites', 'additional-fields', 'language-editor',
                'private-messages', 'mail', 'scheduler', 'database', 'logs', 'monitoring', 'statistics', 'file-manager',
            ],
        ],
        [
            'title' => 'Content',
            'icon' => 'collection',
            'pages' => ['content', 'writing', 'forum', 'surveys', 'site-search', 'rss', 'sitemap', 'feedback'],
        ],
        [
            'title' => 'Developers',
            'icon' => 'code-slash',
            'pages' => [
                'architecture', 'creating-modules', 'templates', 'custom-themes', 'core-functions', 'database-api',
                'template-api', 'security-api', 'admin-api', 'content-types', 'rest-api', 'performance',
            ],
        ],
        [
            'title' => 'About',
            'icon' => 'info-circle',
            'pages' => ['support', 'security-policy', 'eduard-laas', 'privacy-policy'],
        ],
    ],
    'extra' => ['search', '404'],
    'foot' => [
        [
            'title' => 'Documentation',
            'links' => [
                ['label' => 'Installation', 'url' => '/installation.html'],
                ['label' => 'Admin panel', 'url' => '/admin-guide.html'],
                ['label' => 'Content', 'url' => '/content.html'],
                ['label' => 'Developers', 'url' => '/architecture.html'],
                ['label' => 'Updates', 'url' => '/upgrade.html'],
            ],
        ],
        [
            'title' => 'Community',
            'links' => [
                ['label' => 'GitHub', 'url' => 'https://github.com/SLAED-CMS/SLAED', 'icon' => 'github'],
                ['label' => 'Discussions', 'url' => 'https://github.com/SLAED-CMS/SLAED/discussions', 'icon' => 'chat-dots'],
                ['label' => 'YouTube', 'url' => 'https://www.youtube.com/@SLAED-CMS', 'icon' => 'youtube'],
                ['label' => 'X', 'url' => 'https://x.com/slaed_cms', 'icon' => 'twitter-x'],
            ],
        ],
        [
            'title' => 'Project',
            'links' => [
                ['label' => 'slaed.net', 'url' => 'https://slaed.net/'],
                ['label' => 'Help and support', 'url' => '/support.html'],
                ['label' => 'Security policy', 'url' => '/security-policy.html'],
                ['label' => 'Privacy policy', 'url' => '/privacy-policy.html'],
            ],
        ],
    ],
];
