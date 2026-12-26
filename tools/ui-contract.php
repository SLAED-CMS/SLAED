<?php
# Author: Eduard Laas
# 2005 - 2026 SLAED
# License: MIT
# Website: slaed.net

# The machine-readable theme contract: `.rules/theme.md` is the prose, and this file is the authority, because `.rules/` is untracked

return [
    'marker' => '/* --- end tokens --- */',
    'prefix' => '--sl-',

    # Theme packages the audit walks. `api` is the file holding the :root block above the marker
    'themes' => [
        'admin' => [
            'root' => 'public/templates/admin',
            'api' => 'public/templates/admin/assets/css/base.css',
            # The site theme has a dock.css of its own, while layout.css of the site builder and phoenix.css of the screensaver belong to the admin theme alone
            'css' => [
                'public/templates/admin/assets/css/base.css', 'public/templates/admin/assets/css/dock.css', 'public/templates/admin/assets/css/layout.css',
                'public/templates/admin/assets/css/phoenix.css', 'public/templates/admin/assets/css/theme.css', 'public/templates/admin/assets/editors/toastui/skin.css',
            ],
            'kind' => 'admin',
        ],
        'aurora' => [
            'root' => 'public/templates/aurora',
            'api' => 'public/templates/aurora/assets/css/base.css',
            # The runtime bundles the directory by name and the audit walks this list, so a file missing here is bundled and never checked
            'css' => [
                'public/templates/aurora/assets/css/base.css', 'public/templates/aurora/assets/css/dock.css', 'public/templates/aurora/assets/css/presentation.css',
                'public/templates/aurora/assets/css/theme.css', 'public/templates/aurora/assets/editors/toastui/skin.css',
            ],
            'kind' => 'frontend',
        ],
    ],

    # Semantic axes. Closed list: a new axis is a contract change, never a local decision
    'axes' => [
        'color' => [
            'prefix' => '',
            # The role `tint` is a translucent wash of the brand colour, unlike `primary-subtle`, which is opaque and hides what it covers
            'roles' => ['bg', 'surface', 'border', 'text', 'primary', 'success', 'warning', 'danger', 'accent', 'info', 'on-solid', 'scrim', 'tint'],
            'steps' => ['subtle', 'muted', '', 'strong', 'inverse', 'sunken', 'raised'],
        ],
        # Steps 9 to 11 are the gap between the sections of a page, which only a frontend theme declares
        'space' => ['prefix' => 'space', 'roles' => ['1', '2', '3', '4', '5', '6', '7', '8', '9', '10', '11']],
        'radius' => ['prefix' => 'radius', 'roles' => ['1', '2', '3', 'pill', 'circle']],
        # The step `hero` is the largest type of a page; folded onto `display` it would be sized like an h1 and lose its rank
        'font' => ['prefix' => 'font', 'roles' => ['hero', 'display', 'h1', 'h2', 'h3', 'h4', 'body', 'small', 'micro']],
        'face' => ['prefix' => 'face', 'roles' => ['body', 'display', 'mono', 'quote']],
        'line' => ['prefix' => 'line', 'roles' => ['tight', 'normal', 'loose']],
        'weight' => ['prefix' => 'weight', 'roles' => ['normal', 'medium', 'semibold', 'bold']],
        'track' => ['prefix' => 'track', 'roles' => ['tight', 'normal', 'wide']],
        'shadow' => ['prefix' => 'shadow', 'roles' => ['xs', 'raised', 'float', 'overlay', 'inset', 'focus', 'color']],
        # The role `caption` is the shade under a caption on a picture, one for the site strip and the brand archive, because their stops are one decision
        'grad' => ['prefix' => 'grad', 'roles' => ['line', 'gloss', 'stripe', 'caption', 'progress-1', 'progress-2', 'progress-3', 'progress-4', 'progress-5']],
        # The role `scale` is the motion switch: every API duration is multiplied by it, and only reduced motion and :root[data-sl-still] set it to 0
        'time' => ['prefix' => 'time', 'roles' => ['fast', 'base', 'slow', 'scale']],
        'ease' => ['prefix' => 'ease', 'roles' => ['out', 'in-out']],
        # The layer `raised` names what sits on the decorative floor of a component with a local stack; every other role leaves the flow
        'z' => ['prefix' => 'z', 'roles' => ['base', 'raised', 'dropdown', 'sticky', 'overlay', 'modal', 'popover', 'toast']],
        'size' => ['prefix' => 'size', 'roles' => ['control', 'chip', 'tile', 'avatar', 'icon-xs', 'icon-sm', 'icon-md', 'icon-lg', 'icon-xl']],
        'fade' => ['prefix' => 'fade', 'roles' => ['subtle', 'muted', 'disabled']],
        'layout' => ['prefix' => 'layout', 'roles' => ['container', 'sidebar', 'gutter', 'grid']],
        'bp' => ['prefix' => 'bp', 'roles' => ['sm', 'md', 'lg', 'xl']],
    ],

    # Ladders. A value either sits on a step or carries an allowlist entry with a written reason
    'ladders' => [
        'space' => [
            'steps' => [2, 4, 8, 10, 12, 16, 20, 24, 32, 40, 48],
            'unit' => 'px',
            'tokens' => [
                '--sl-space-1', '--sl-space-2', '--sl-space-3', '--sl-space-4', '--sl-space-5', '--sl-space-6',
                '--sl-space-7', '--sl-space-8', '--sl-space-9', '--sl-space-10', '--sl-space-11',
            ],
        ],
        # The hero step is 38, because 48 crowded the label of its pane, and the micro step is 12, because the owner found 11 too small on 2026-10-08
        'font-size' => [
            'steps' => [12, 13, 14, 16, 18, 20, 24, 32, 38],
            'unit' => 'px',
            'tokens' => [
                '--sl-font-micro', '--sl-font-small', '--sl-font-body', '--sl-font-h4', '--sl-font-h3',
                '--sl-font-h2', '--sl-font-h1', '--sl-font-display', '--sl-font-hero',
            ],
        ],
        'line-height' => ['steps' => [1.2, 1.45, 1.6], 'unit' => '', 'tokens' => ['--sl-line-tight', '--sl-line-normal', '--sl-line-loose']],
        'font-weight' => ['steps' => [400, 500, 600, 700], 'unit' => '', 'tokens' => ['--sl-weight-normal', '--sl-weight-medium', '--sl-weight-semibold', '--sl-weight-bold']],
        'border-radius' => ['steps' => [4, 8, 12], 'unit' => 'px', 'tokens' => ['--sl-radius-1', '--sl-radius-2', '--sl-radius-3']],
        'transition' => ['steps' => [0.15, 0.2, 0.35], 'unit' => 's', 'tokens' => ['--sl-time-fast', '--sl-time-base', '--sl-time-slow']],
        'opacity' => ['steps' => [0.8, 0.55, 0.45], 'unit' => '', 'tokens' => ['--sl-fade-subtle', '--sl-fade-muted', '--sl-fade-disabled']],
        'breakpoint' => ['steps' => [560, 768, 900, 1200], 'unit' => 'px', 'tokens' => ['--sl-bp-sm', '--sl-bp-md', '--sl-bp-lg', '--sl-bp-xl']],
    ],

    # Easing keeps two spellings only: the keyword and one curve
    'easing' => ['ease', 'cubic-bezier(0.4, 0, 0.2, 1)'],

    # Values a ladder never covers. Growing this list requires the reason written beside the entry
    'allowlist' => [
        'properties' => [
            'grid-template' => 'a track list is structure, not a visual decision',
            'grid-template-columns' => 'a track list is structure, not a visual decision',
            'grid-template-rows' => 'a track list is structure, not a visual decision',
            'grid-template-areas' => 'a named area map is structure',
            'grid-area' => 'names a cell, carries no visual value',
            'grid-column' => 'names a track span, carries no visual value',
            'grid-row' => 'names a track span, carries no visual value',
            'flex' => 'grow, shrink and basis are layout arithmetic',
            'flex-basis' => 'layout arithmetic',
            'flex-grow' => 'layout arithmetic',
            'flex-shrink' => 'layout arithmetic',
            'order' => 'source order override, carries no visual value',
            'aspect-ratio' => 'a proportion, not a size a theme repaints',
            'content' => 'a string or counter, owned by the rule that shows it',
            'counter-reset' => 'a counter name and seed',
            'counter-increment' => 'a counter name and step',
            'top' => 'placement is structure entirely',
            'right' => 'placement is structure entirely',
            'bottom' => 'placement is structure entirely',
            'left' => 'placement is structure entirely',
            'inset' => 'placement is structure entirely',
            'background-position' => 'places an image inside its box',
            'background-size' => 'scales an image inside its box',
            'transform' => 'a geometric operation, not a repaintable value',
            'transform-origin' => 'a geometric anchor',
            'stroke-dasharray' => 'traces one path, measured against that path',
            'stroke-dashoffset' => 'traces one path, measured against that path',
            'will-change' => 'names a property, holds no value',
            'clip-path' => 'a geometric mask',
            # The figure aligns a glyph against its own baseline, so a ladder step here would fight the typeface instead of the design
            'vertical-align' => 'an optical offset measured against the font, not a rhythm step',
            # It estimates the box of what is not rendered yet; a wrong one costs a scroll jump and changes no pixel
            'contain-intrinsic-size' => 'a rendering hint for skipped content, never a painted value',
            # The factors say how much of the picture's own colour shows through, which is neither a colour nor a size a theme repaints
            'filter' => 'a treatment of a picture measured against the picture itself, not a colour or a size of the theme',
        ],
        'values' => [
            '0' => 'the absence of a value is not a decision',
            '1' => 'neutral in opacity and line-height',
            '1px' => 'a hairline is structural; anything thicker is a component decision',
            '-1px' => 'a hairline pulled back by its own width, so two borders share one line; the optical counterpart of 1px and never a rhythm step',
            'solid' => 'a border style keyword',
            '100%' => 'fills its container',
            '100vh' => 'fills the viewport',
            '100vw' => 'fills the viewport',
            'auto' => 'hands the value to layout',
            'none' => 'the absence of a value is not a decision',
            'inherit' => 'defers to the ancestor',
            'transparent' => 'the absence of a colour is not a colour decision',
            'currentcolor' => 'defers to the colour already decided',
            '0.01ms' => 'motion off, not a duration',
            # A spinner or a marquee that eases stutters at every cycle boundary, because the curve restarts where it ended
            'linear' => 'a constant rate, which is what a looping animation needs instead of a curve',
            '-9999px' => 'text pushed off the canvas so an icon can stand where it was: a hiding technique, not a typographic decision',
            # The quotation mark of .sl-pres-voice::before is an ornament sized against its card, and no text of the page reads at this size
            '80px' => 'the ornament glyph of a quotation, sized as a sign and not as type',
        ],
        'shapes' => [
            'circle-radius' => '50% on border-radius makes a circle and is geometry',
            'triangle-border' => 'border: <n>px solid transparent draws a CSS triangle; the width is geometry',
        ],
        'sites' => [],
    ],

    # Sets with no order: a ladder cannot apply, so members are checked for mutual distinguishability
    'categorical' => [
        'chart' => ['members' => ['up', 'down', 'cpu', 'ram'], 'mindiff' => 60],
        'season' => ['members' => ['winter', 'spring', 'summer', 'autumn', 'newyear'], 'mindiff' => 40],
        # A poll paints its options with the five tones by option number, so no option is more than another and no ladder applies
        'progress' => ['members' => ['1', '2', '3', '4', '5'], 'mindiff' => 60],
    ],

    # The prop is closed, the component is open but declared here; `mix` is a prop, because a root token cannot hold it when the tone itself is scoped
    'props' => [
        'bg', 'border', 'text', 'radius', 'height', 'width', 'min-width', 'max-width', 'min-height', 'max-height',
        'pad-x', 'pad-y', 'gap', 'shadow', 'ring', 'dur', 'ease', 'mix',
    ],
    # The `col-*` entries are the column widths of a fixed admin table, which CSS spells as one width per cell and not as one track list
    'components' => [
        'adm', 'alert', 'alert-act', 'archive', 'arrow', 'aurora', 'ava', 'avatar', 'badge', 'band', 'bar', 'beam', 'brand', 'btn', 'btn-mini',
        'builder', 'builder-pick', 'builder-thumb', 'bullet',
        'cab-act', 'cab-msg', 'cab-ring',
        'capsule', 'changelog', 'changelog-body', 'changelog-date',
        'changelog-files', 'changelog-stat', 'check', 'check-list', 'check-tick', 'chip', 'chip-tint', 'code', 'col-actions', 'col-author',
        'col-check', 'col-count', 'col-date', 'col-form', 'col-id', 'col-ip', 'col-lang', 'col-last', 'col-module', 'col-num', 'col-sent',
        'col-status', 'com', 'com-arrow', 'com-ava', 'com-ring', 'count', 'cover', 'crumb', 'crumb-bar', 'demo', 'dial', 'dock', 'donut',
        'drop', 'edge', 'editor', 'editor-mode', 'editor-tab', 'emoji', 'emoji-full', 'emoji-grid', 'empty', 'entry', 'f-title', 'fav', 'feedback',
        'field', 'figure', 'flash', 'flash-bar', 'fm-as',
        'fm-bar', 'fm-body', 'fm-busy', 'fm-drop', 'fm-edit', 'fm-empty', 'fm-field', 'fm-filter', 'fm-kind', 'fm-mode',
        'fmenu', 'fm-panel', 'fm-pick', 'fm-preview', 'fm-props', 'fm-quota', 'fm-row', 'fm-search', 'fm-sep', 'fm-split', 'fm-thumb',
        'fm-tile', 'footer', 'form', 'form-label', 'form-side', 'forum', 'fp', 'fp-ava', 'fresh', 'fresh-day', 'fresh-days', 'fresh-month',
        'fresh-now', 'fresh-week', 'gauge', 'graph', 'group', 'guard', 'header', 'hub-head', 'hub-row',
        'ico', 'idea', 'info-row', 'item', 'knob', 'ladder', 'ladder-bar', 'lang', 'led', 'letter', 'live-dot',
        'login', 'login-drop', 'login-footer', 'login-header', 'logo', 'madein', 'marquee', 'menu', 'meta',
        'meter', 'metric', 'modal', 'modal-act', 'modal-btn', 'mode', 'module-head', 'monitor-table', 'move', 'msg', 'msg-brand', 'nav', 'node-find', 'opt', 'opt-lamp', 'opt-rail',
        'pager', 'pager-dot', 'pager-item', 'pane', 'pane-cap', 'panel', 'panel-feed', 'phx', 'phx-badge', 'phx-ground', 'phx-pop', 'phx-shine',
        'placeholder', 'plot', 'pointer', 'pmf-ava', 'pmf-blank', 'pmf-chip', 'pmf-day',
        'pmf-head', 'pmf-mate', 'pmf-meta', 'pmf-pane', 'pmf-slot', 'pmf-text', 'pmf-who',
        'popover', 'pres', 'pres-panel', 'pres-ground', 'pres-inset', 'pres-core', 'pres-frame', 'pres-muted', 'pres-link', 'pres-good', 'pres-warn', 'pres-photo', 'pres-rain',
        'profile-ava', 'profile-dot', 'progress', 'proof', 'pulse', 'qr', 'quote', 'radio',
        'rail', 'rank', 'ratings', 'ring', 'ripple', 'row', 'scroll', 'search', 'seg', 'seg-knob', 'select', 'set', 'sep',
        'session', 'setup', 'setup-seal', 'shot', 'shot-side', 'site', 'site-img', 'skel', 'stats', 'statx',
        'skel-row', 'skel-tile', 'slide', 'slide-cont', 'solid', 'solid-bad', 'solid-good', 'solid-link', 'solid-warn',
        'sort', 'spark', 'spin', 'sublist', 'switch', 'switch-knob', 'switch-on',
        't-icon', 'table', 'tab', 'thumb', 'tile', 'toast',
        'toolbar', 'toolbar-row', 'tooltip', 'topbar', 'touch', 'tree', 'users-chip', 'veil', 'view', 'vote', 'wheel', 'wheel-eye', 'wordmark', 'wordmark-img', 'wrap',
    ],

    # Written from outside CSS by a template or a script, read only by CSS. Never API
    'data' => [
        '--sl-d-arrow' => 'popover arrow offset, plugins/system/slaed.js',
        '--sl-d-left' => 'left edge of a zone of the hand as a share of its chart, templates/admin/assets/js/admin-ui.js',
        '--sl-d-n' => 'number of columns of a chart, templates/admin/assets/js/admin-ui.js',
        '--sl-d-v' => 'height of a bar as a share of its scale, templates/admin/assets/js/admin-ui.js',
        '--sl-d-width' => 'width of a zone of the hand as a share of its chart, templates/admin/assets/js/admin-ui.js',
        '--sl-d-admins' => 'session donut end of the administration share, templates/*/partials/session-summary.html',
        '--sl-d-bots' => 'session donut end of the bot share, templates/*/partials/session-summary.html',
        '--sl-d-box-h' => 'height of a ring of the site builder over a part of the page, plugins/system/builder.js',
        '--sl-d-box-w' => 'width of a ring of the site builder over a part of the page, plugins/system/builder.js',
        '--sl-d-box-x' => 'left edge of a ring of the site builder in the page, plugins/system/builder.js',
        '--sl-d-box-y' => 'top edge of a ring of the site builder in the page, plugins/system/builder.js',
        '--sl-d-count' => 'speed dial item count, plugins/system/filemanager.js',
        '--sl-d-device' => 'width of the device the frame of the site builder shows, templates/admin/assets/js/layout.js',
        '--sl-d-depth' => 'nesting depth of a comment or of a check list row, templates/aurora/fragments/comment.html and templates/*/fragments/check-list.html',
        '--sl-d-dock-lift' => 'height the notice of the panel and the site climbs over a floating menu lying under it, plugins/system/dock.js',
        '--sl-d-dock-px' => 'left of a pop of the floating menu over its icon inside the window, plugins/system/dock.js',
        '--sl-d-dock-py' => 'top of a pop of the upright floating menu beside its icon inside the window, plugins/system/dock.js',
        '--sl-d-dock-s' => 'growth of one icon of the floating menu under the pointer, plugins/system/dock.js',
        '--sl-d-dock-tile' => 'tile of the upright floating menu lowered to stand whole on a short screen, plugins/system/dock.js',
        '--sl-d-dock-x' => 'centre of the floating menu across the window, plugins/system/dock.js',
        '--sl-d-dock-y' => 'centre of the floating menu down the window, plugins/system/dock.js',
        '--sl-d-duration' => 'profile feed scroll duration, plugins/system/slaed.js',
        '--sl-d-editor-floor' => 'height of the field CodeMirror takes the place of, plugins/system/editor.js',
        '--sl-d-focus' => 'point of a picture its crop keeps in view, object-position of templates/aurora/sections/*.html',
        '--sl-d-frame' => 'height of the frame of an embedded page, the field height of templates/aurora/sections/embed.html',
        '--sl-d-float-left' => 'floating panel viewport left, plugins/system/slaed.js',
        '--sl-d-float-top' => 'floating panel viewport top, plugins/system/slaed.js',
        '--sl-d-group' => 'colour of a group on its ladder step, its contrast tiles and the bind swatch of its form, templates/admin/fragments/group-step.html,'
            .' partials/group-form.html and assets/js/admin-ui.js',
        '--sl-d-hint-x' => 'editor variable list left inside its card, at the caret or under the capsule button, plugins/system/editor.js',
        '--sl-d-hint-y' => 'editor variable list top inside its card, below the caret line or at the top of the card, plugins/system/editor.js',
        '--sl-d-i' => 'place of a check among the bars of the cockpit lamp, which times its scan, templates/admin/partials/cockpit.html and'
            .' templates/aurora/partials/presentation-hero.html',
        '--sl-d-knob-w' => 'width of the chosen cell of a segmented switch, which its plate takes, plugins/system/slaed.js',
        '--sl-d-knob-x' => 'left of the chosen cell of a segmented switch inside its track, where its plate travels, plugins/system/slaed.js',
        '--sl-d-pill-x' => 'editor capsule horizontal offset the grip moved it by, plugins/system/editor.js',
        '--sl-d-pill-y' => 'editor capsule vertical offset the grip moved it by, plugins/system/editor.js',
        '--sl-d-rank' => 'colour of the lit marks of a group rank, templates/*/fragments/rank.html',
        '--sl-d-view-height' => 'height of what the editor preview shows, measured in its sandboxed frame, plugins/system/editor.js',
        '--sl-d-members' => 'session donut end of the member share, templates/*/partials/session-summary.html',
        '--sl-d-meter' => 'profile completeness percentage, templates/aurora/partials/account-settings.html and plugins/system/slaed.js',
        '--sl-d-at' => 'settings rail mark index, templates/aurora/partials/account-settings.html',
        '--sl-d-of' => 'settings rail mark count less one, templates/aurora/partials/account-settings.html',
        '--sl-d-part' => 'share of a measured figure as a percentage, templates/aurora/fragments/presentation-stat.html, partials/presentation-stats.html'
            .' and partials/presentation-runtime.html, the shares of the watch window, templates/*/partials/session-stats.html,'
            .' and the fill of a meter, templates/admin/fragments/meter.html',
        '--sl-d-gate-top' => 'fraction of a pixel that sets the request guard gate on the first whole device pixel in its scene, plugins/presentation/presentation.js',
        '--sl-d-gate-y' => 'whole device pixels the request guard gate stands below its place, registered without inheritance in presentation.css,'
            .' plugins/presentation/presentation.js',
        '--sl-d-net-y' => 'whole device pixels the globe of the request guard and its radar stand off the middle of the lanes, registered without'
            .' inheritance in presentation.css, plugins/presentation/presentation.js',
        '--sl-d-pointer-x' => 'pointer viewport horizontal position, registered without inheritance in theme.css, plugins/system/slaed.js and builder.js',
        '--sl-d-pointer-y' => 'pointer viewport vertical position, registered without inheritance in theme.css, plugins/system/slaed.js and builder.js',
        '--sl-d-run' => 'share of a whole-list job done, which the line along the foot of its alert fills, templates/admin/assets/js/admin-ui.js',
        '--sl-d-rail' => 'height of the sticky section rail of the presentation page, plugins/system/slaed.js',
        '--sl-d-ring' => 'colour of the group on the ring of an avatar, templates/aurora/partials/account-home.html, account-profile.html, block-user-info.html and'
            .' privat-view.html and users.html, fragments/comment.html and forum-post.html',
        '--sl-d-share' => 'share of members a group holds against the largest group, as a fraction, templates/admin/fragments/group-step.html',
        '--sl-d-spy' => 'settings rail progress width, and the presentation rail progress in pixels, plugins/system/slaed.js',
        '--sl-d-swatch' => 'colour one swatch of a palette shows, and the value the own-colour wheel holds, templates/admin/partials/group-form.html and assets/js/admin-ui.js',
        '--sl-d-toast' => 'time a notice stays, which the ring of the panel notice counts down, plugins/system/slaed.js',
        '--sl-d-turn' =>'place of a node in a staggered row: a solid head or a window head its beam crosses and a part of a ground rising, templates/admin/assets/js/admin-ui.js,'
            .' a rating star that bursts, plugins/system/slaed.js, and a check row of the installer, templates/admin/pages/setup.html',
        '--sl-d-x' => 'horizontal position of a travelling card or packet inside its scene, plugins/presentation/presentation.js, and of the pointer'
            .' inside a home tile, a tile of figures or a pressed control of the panel, templates/admin/assets/js/admin-ui.js',
        '--sl-d-y' => 'vertical position of a travelling card inside its scene, plugins/presentation/presentation.js, and of the pointer'
            .' inside a home tile, a tile of figures or a pressed control of the panel, templates/admin/assets/js/admin-ui.js',
    ],

    # Names read by JavaScript through getComputedStyle. Renaming one edits the script in the same commit
    'js' => [
        '--sl-size-chip' => 'public/plugins/system/slaed.js, drives speed dial geometry',
        '--sl-primary' => 'public/plugins/presentation/presentation.js, paints the visits of the rhythm chart',
        '--sl-accent' => 'public/plugins/presentation/presentation.js, paints the hosts of the rhythm chart',
        '--sl-text-muted' => 'public/plugins/presentation/presentation.js, paints the axis labels of the rhythm chart',
        '--sl-border' => 'public/plugins/presentation/presentation.js, paints the grid of the rhythm chart',
        '--sl-font-micro' => 'public/plugins/presentation/presentation.js, sizes the axis labels of the rhythm chart',
    ],

    # Files outside the theme packages that declare or read theme token names
    'places' => [
        'public/templates/aurora/fragments/comment.html',
        'public/templates/aurora/partials/account-home.html',
        'public/templates/aurora/partials/account-profile.html',
        'public/templates/aurora/partials/account-settings.html',
        'public/templates/aurora/partials/block-user-info.html',
        'public/templates/aurora/partials/users.html',
        'public/templates/aurora/partials/session-summary.html',
        'public/templates/admin/partials/session-summary.html',
        'public/templates/aurora/partials/session-stats.html',
        'public/templates/admin/partials/session-stats.html',
        'public/templates/aurora/partials/presentation-hero.html',
        'public/templates/aurora/partials/presentation-stats.html',
        'public/templates/aurora/fragments/presentation-ring.html',
        'public/templates/aurora/fragments/presentation-stat.html',
        'admin/modules/monitor.php',
        'admin/modules/admins.php',
        'public/plugins/system/slaed.js',
        'public/plugins/system/filemanager.js',
        'public/plugins/presentation/presentation.js',
        'tests/Unit/EditorWindowTest.php',
        'public/error.html',
    ],

    # The colour ramp, derived by `--ramp` and never invented; each step carries a role, which lets the ramp reverse for dark while the roles hold
    'ramp' => [
        'saturation' => 30,
        # Chroma decides beside the ratio, because a near-white with three points of chroma reads 100 in HSL and would be filed as a colour
        'chroma' => 12,
        'roles' => [
            '50' => 'background',
            '100' => 'background',
            '200' => 'hovered background',
            '300' => 'hovered background',
            '400' => 'border',
            '500' => 'border',
            '600' => 'solid fill',
            '700' => 'solid fill',
            '800' => 'text',
            '900' => 'text',
        ],
        # Lightness per step as `--ramp` found it in each theme; steps of a family at one lightness are values that serve one role and collapse
        'families' => [
            'admin' => [
                'blue' => ['50' => 61.6, '100' => 56.5, '200' => 49.3, '300' => 42.0, '400' => 42.0, '500' => 42.0, '600' => 42.0, '700' => 39.0, '800' => 26.9, '900' => 26.3],
                'gray' => ['50' => 100.0, '100' => 98.7, '200' => 96.5, '300' => 95.9, '400' => 95.0, '500' => 92.9, '600' => 91.3, '700' => 70.3, '800' => 33.2, '900' => 11.0],
                'green' => ['50' => 56.3, '200' => 46.7, '300' => 46.5, '500' => 46.5, '600' => 46.5, '800' => 36.7, '900' => 36.3],
                'orange' => ['50' => 54.1, '200' => 54.1, '500' => 54.1, '700' => 43.7, '900' => 40.4],
                'red' => ['50' => 62.0, '200' => 59.2, '300' => 59.2, '500' => 59.2, '600' => 52.4, '800' => 49.4, '900' => 41.8],
                'teal' => ['50' => 70.6, '300' => 70.6, '600' => 46.7, '900' => 32.4],
                'violet' => ['50' => 62.0, '300' => 47.3, '600' => 46.9, '900' => 41.8],
            ],
            'aurora' => [
                'blue' => ['50' => 72.7, '100' => 67.4, '200' => 63.7, '300' => 61.0, '400' => 57.6, '500' => 56.0, '600' => 53.4, '700' => 50.6, '800' => 44.5, '900' => 20.2],
                'gray' => ['50' => 100.0, '100' => 98.2, '200' => 96.3, '300' => 92.4, '400' => 88.4, '500' => 72.7, '600' => 39.8, '700' => 20.6, '800' => 10.1, '900' => 0.0],
                'green' => ['50' => 65.9, '100' => 65.9, '200' => 64.3, '300' => 62.5, '400' => 56.3, '500' => 46.7, '600' => 36.3, '700' => 36.3, '800' => 36.3, '900' => 36.3],
                'orange' => ['50' => 57.1, '200' => 57.1, '400' => 54.1, '500' => 54.1, '700' => 54.1, '900' => 54.1],
                'red' => ['50' => 72.7, '100' => 62.0, '200' => 61.6, '300' => 60.2, '500' => 52.4, '600' => 41.8, '700' => 41.8, '800' => 41.8, '900' => 41.8],
                'teal' => ['50' => 46.7, '500' => 39.4, '900' => 32.4],
                'violet' => ['50' => 62.0, '200' => 46.9, '500' => 41.8, '700' => 41.8, '900' => 41.8],
            ],
        ],
    ],

    # Generated by tools/ui-shots.mjs from pairs that actually meet on screen, checked offline here
    'contrast' => [
        'aa' => 4.5,
        'aalarge' => 3.0,
        'large' => ['size' => 18.66, 'boldsize' => 14.0],
        'pairs' => [],
    ],

    # Counts that may not grow against the baseline; `tokens` and `single` stay out, because extracting an axis into the API block raises both on purpose
    'ratchet' => ['count', 'bare', 'dup', 'names', 'dead', 'alias', 'unsat', 'unmet', 'scoped', 'classes', 'important', 'contrast', 'clash', 'raw'],

    # Repeated rule bodies, each with the reason it is not merged; the key is the sorted selectors joined by ', ', as checkDupBlocks() compares them
    'duplicates' => [
        # A part of the series against a part of another screen that only meets it on the same steps: a join would tie two screens together
        '.sl-long, .sl-set-name',
        '.sl-fm-tile-cap small, .sl-meter-note',
        '.sl-fm-win .sl-fm-main, .sl-pane-two > *',
        '.sl-editor-diff-body, .sl-pane-side',
        # A utility gap beside the input of one form field, whose definition nobody editing the field would look for in the utility block
        '.sl-div-field label input, .sl-inline-gap',
        # The count badge of a sidebar block and one field of a list filter: two components sharing three declarations by coincidence
        '.sl-filter-field, .sl-wrapper.sl-admin-shell .sl-admin-sidebar .sl-block-sidebar-count-label',
        # The name cell of the file manager and a field row of the language editor
        '.sl-fm-name, .sl-lang-edit-row .sl-div-field',
        # The key list of the pager tip and the feature list of the panel login: two bare lists as a grid with one gap, which share nothing else
        '.sl-admin-login-list, .sl-pager-tip-keys',
        # The open section of the panel menu and the name of an editor palette row: two labels in the strong brand tone that share nothing else
        '.sl-editor-pal-name b, .sl-wrapper.sl-admin-shell .sl-admin-sidebar .sl-menu-list-item > a[aria-current="page"]',
        # Page furniture and the rail parts of the editor window, which hide at one shared breakpoint and share nothing else
        '#block-idea, #block-feedback, .sl-profile-hub-row > span:nth-of-type(1), .sl-profile-hub-row-head, '
            .'.sl-fm-win .sl-fm-rail-cap, .sl-fm-win .sl-fm-rail-sep, .sl-fm-win .sl-fm-rail-foot, '
            .'.sl-fm-win .sl-fm-rail-item small, .sl-fm-win .sl-fm-rows-head span:nth-child(4), '
            .'.sl-fm-win .sl-fm-row span:nth-child(4), .sl-fm-win .sl-fm-rows-head span:nth-child(5), '
            .'.sl-fm-win .sl-fm-row span:nth-child(5)',
        # Three hover states that fade to the same step, each beside the component it belongs to
        '.sl-block-sidebar h3:hover, .sl-but:hover, .sl-but-blue:hover, .sl-but-red:hover, .sl-but-green:hover, .sl-but-foot:hover, .sl-but-back:hover, '
            .'.sl-dashboard-panel-head:hover',
        # Three groups of aurora that met on the type and icon ladders; merging would file an element reset or one glyph in a list that names nothing
        '.sl-chip.sl-topic-post .bi, .sl-chip.sl-topic-edit .bi, .sl-fm-win .sl-fm-drop small, .sl-fm-win .sl-fm-view .sl-pager-info, small',
        '.sl-block-pm a > .bi:last-child, .sl-cab-nav .sl-cab-act b, .sl-pmf-mate small',
        '.bi-stars, .sl-cab-nav .sl-cab-act .sl-cat-ico .bi, .sl-msg-search .sl-home-link .bi, .sl-pmf-slot-more i',
        # The hover of a forum row and a resting note of aurora, which met when 0.9 and 0.75 folded onto one step
        '.sl-forum-jump:hover, .sl-session-note',
        # An element default, a utility for any inline run and one label; merging would move the element reset into a utility block
        '.sl-label, .sl-text-bold, strong, b',
        # A chip with a checked radio and a pressed filter button of the upload panel, which drift apart the moment one of them stops being a tint
        '.sl-fm-win .sl-fm-as label:has(input:checked), .sl-fm-win .sl-fm-filter[aria-pressed="true"]',
        # Three groups of marks that met when every mark took the base tone of its status; they are separate components, and two groups cross a file
        '.sl-text-success, .sl-profile-proof:nth-child(2) i, '
            .'.sl-radio-group.sl-radio-switch:has(input[value="1"]:checked) .sl-radio:has(input:checked), '
            .'.sl-session-line[data-sl-audience="users"] > .bi, .sl-fm-win .sl-fm-job.sl-is-done > .bi, .sl-topic-moderated .bi',
        '.sl-text-danger, .sl-hide::before, .sl-hide::after, .sl-profile-proof.sl-is-warn i, '
            .'.sl-profile-wide.sl-is-warn h3 i, .sl-fm-win .sl-fm-job.sl-is-fail > .bi',
        '.sl-profile-row-private > i, .sl-session-line[data-sl-audience="bots"] > .bi, .sl-topic-hot .bi, .sl-topic-admin .bi',
        # A category of the catalogue and a state of a message wear one colour under two names on purpose and are free to part
        '.sl-cat-tone-2, .sl-pmf-slot-keep',
        # Five groups the colour fold closed over: they share a role and not a component, and four of them cross a file no selector list can cross
        '.sl-changelog-commit:hover, .sl-code-row-odd, .toastui-editor-contents pre, .toastui-editor-context-menu .menu-item:hover, '
            .'.toastui-editor-popup-add-heading ul li:hover',
        '.sl-changelog-commit-alt, .toastui-editor-popup-add-table .toastui-editor-table-cell.header, a.sl-profile-hub-row:hover',
        '.sl-i-vk:hover, .toastui-editor-defaultUI .toastui-editor-ok-button:hover',
        '.sl-urating a.sl-star:has(~ a.sl-star:hover) .bi, .sl-urating a.sl-star:hover .bi, .toastui-editor-contents a:hover',
        '.sl-login-top--head > li > a:hover, .sl-login-top--head > li > a:focus-visible, '
            .'.sl-login-top--head > li > .sl-login-toggle:hover, .sl-login-top--head > li > .sl-login-toggle:focus-visible, '
            .'.sl-profile-feed .sl-tabs-link:hover, .sl-profile-hub-row b, .sl-table-head th a, .toastui-editor-contents h1, '
            .'.toastui-editor-contents h2, .toastui-editor-contents h3, .toastui-editor-contents h4, .toastui-editor-contents h5, '
            .'.toastui-editor-contents h6',
        # Three chips beside three freshness and liveness marks in one wash: a chip is a printed label, a mark is a reading of the clock
        '.sl-chip-info, a.sl-chip-info, .sl-fresh-week',
        '.sl-chip-success, a.sl-chip-success, .sl-live-chip.sl-is-paused .sl-live-act',
        '.sl-chip-warn, a.sl-chip-warn, .sl-fresh-days',
        # The faint text of a disabled rail item beside the syntax marks of the markdown source: a state of a control and a notation in one tone
        '.sl-fm-win .sl-fm-rail-item[disabled] b, .sl-fm-win .sl-fm-rail-item[disabled] .bi, '
            .'.toastui-editor-md-delimiter, .toastui-editor-md-thematic-break, .toastui-editor-md-link, '
            .'.toastui-editor-md-table, .toastui-editor-md-block-quote',
        # The same meeting in aurora, where a footer menu, the glyphs of a read topic and a nested list already share the faint tone
        '.sl-topic-old .bi, .sl-topic-popular-old .bi, .sl-topic-closed .bi, '
            .'.sl-list-item > li ul, .sl-list-item > li ul a, '
            .'.sl-fm-win .sl-fm-rail-item[disabled] b, .sl-fm-win .sl-fm-rail-item[disabled] .bi, '
            .'.toastui-editor-md-delimiter, .toastui-editor-md-thematic-break, .toastui-editor-md-link, '
            .'.toastui-editor-md-table, .toastui-editor-md-block-quote',
        # The item of a tab strip beside the definition list inside a hint: two components that both open as a block with no margin and share nothing else
        '.sl-tabs-item, .sl-tip dl',
        # The control of a live chip beside the thumbnail of a file row: two buttons stripped of their browser chrome, which is need and not one component
        '.sl-live-act, button.sl-fm-thumb',
        # The primary action of the file manager beside a pressed filter of its bar: one is a rank, the other a state, and they part the moment either stops being solid
        '.sl-but-mini.sl-fm-main, .sl-fm-bar .sl-but-mini[aria-pressed="true"]',
        # The open node of the file tree beside the picture kind of a thumbnail: a place the window is standing in and a kind of file, a coincidence of one tint
        '.sl-fm-node[aria-current="true"], .sl-fm-thumb-img',
        # The open node of the file tree beside the way up or down of a pager: a place the window stands in and a resting control, a coincidence of one tint
        '.sl-fm-node[aria-current="true"], .sl-pager-side > a.sl-but-mini',
        # The zip kind of a thumbnail beside the resting key tip of a pager: a kind of file and a control of the list, a coincidence of the subtle system green
        '.sl-fm-thumb-zip, .sl-pager .sl-pager-keys > .sl-but-mini',
        # A selected tile beside a drop target under a dragged file: two states of the same panel that mean different things and are free to part
        '.sl-fm-cell[aria-selected="true"] .sl-fm-tile, .sl-fm-drop.sl-drag-over',
        # The caption of the drop zone beside the title of an empty state: one inviting and one reporting
        '.sl-fm-win .sl-fm-drop b, .sl-empty > b',
        # The note beside a queued file and the term of a property list: two faint labels in two panels of the window
        '.sl-fm-win .sl-fm-job-name small, .sl-fm-win .sl-fm-props dt, .sl-shot-side .sl-fm-props dt',
        # The caption over the queue beside the room the module has left: two readings of the same panel, and the second is a measurement rather than a heading
        '.sl-fm-win .sl-fm-queue-cap, .sl-fm-win .sl-fm-quota',
        # The tab standing open in a profile feed beside a letter of the alphabet index under the pointer: a state and a rank, both painted in the brand fill
        '.sl-profile-feed .sl-tabs-link.sl-is-active, a .sl-letter:hover',
        # The action row of a meta line and a provider button: two inline rows that carry one icon beside one label at the row gap
        '.sl-meta-actions, .sl-oauth-but',
        # A link in a sidebar block beside a link in a table cell: two places one title is cut off with an ellipsis, and they live in two layouts
        '.sl-block-content > li > a, .sl-cell-ellipsis > a:last-child',
        # The buttons under a notice beside the chips of a message filter: two wrapping rows in two components
        '.sl-alert-actions, .sl-pmf-chips',
        # The foot of a reply box, a radio group, the door of a file row and the foot of a Node file card: four components that wrap on one line
        '.sl-file-door, .sl-node-file .sl-meta-foot, .sl-pmf-reply-foot, .sl-radio-group',
        # The two footer lines: two element defaults of the footer at the small step in the muted tone
        '.sl-generates, .sl-license',
        # The two parts of a speed dial beside the control of a live chip: three buttons stripped of their browser chrome, which is need
        '.sl-dial-toggle, .sl-dial-item, .sl-live-act',
        # A quotation in running text beside the two cells of a session line: both have to break an unbreakable run, and nothing else joins a quote to a session
        '#content blockquote, .sl-session-name, .sl-session-module',
        # The body of a preview panel beside the info block of a profile: two grids that close their gaps
        '.sl-preview-body, .sl-profile-info',
        # The subject of a commit beside the total of the visitor summary: a title and a sum in the text tone at the semibold step
        '.sl-changelog-commit-header strong, .sl-session-summary .sl-session-total',
        # The name under a user avatar beside the points beside it: a name and a number, which read at one size today and need not tomorrow
        '.sl-block-user-ava p > a, .sl-block-user-ava p > b, .sl-user-points b',
        # The timestamp of a message slot, the note in a profile hub row and the unit beside a points figure: three smallest-step labels in three components
        '.sl-pmf-slot-top time, .sl-profile-hub-row span, .sl-user-points small',
        # The comment a reply link points at beside the focused mode switch: a place the page jumped to and a control under the keyboard, both drawn with the one ring
        '.sl-com-reply-at .sl-com-cont, .sl-mode-but:focus-visible',
        # The gloss of the round action is restated for the search button, whose own background-image would otherwise stay under the pointer
        '.sl-circle-action:hover, .sl-circle-action:focus-visible, .sl-search-form button.sl-circle-action:hover, '
            .'.sl-search-form button.sl-circle-action:focus-visible',
        # The work area of the cabinet beside the main column of a profile: two page regions that take one rhythm step of padding
        '.sl-cab-main, .sl-profile-split-main',
        # The label of a cabinet action, the figure of a profile score and the caption of a file manager field: three components reaching one tone at one step
        '.sl-cab-act b, .sl-fm-win .sl-fm-label, .sl-profile-score > b',
        # The title of a cabinet row beside the correspondent of a message slot: two titles cut off at the same step
        '.sl-cab-row b, .sl-pmf-slot-top b',
        # The rails of the cabinet, of a profile and of a Node list: three page regions that turn their side border into a bottom one at one breakpoint
        '.sl-cab-rail, .sl-node-rail .sl-duo-aside, .sl-profile-split-rail',

        # Five columns that take the room their neighbours leave and may shrink below their own text, which is need and not one component
        '.sl-alert-body, .sl-cab-rss-form .sl-form-control, .sl-com-right, .sl-fm-win .sl-fm-rail-item > span, .sl-fp-right',
        # The same growing column in the administrative theme: a search field, the pagers over and under a list, three language editor controls, the file browser name
        '.sl-alert-body, .sl-fm-ops input[type="text"], .sl-fm-win .sl-fm-rail-item > span, '
            .'.sl-lang-edit-row .sl-div-field input[type="text"], .sl-lang-edit-row .sl-div-field .sl-select-config, '
            .'.sl-lang-edit-row .sl-div-field .sl-select, .sl-list-bottom-pager, .sl-list-head-pager, .sl-modal-bar [data-sl-icon-search]',
        # Four boxes that stack their children; the dialog is the canon of the window, and the block of one component would hide it
        '.sl-changelog-filter-field, .sl-fm-win .sl-fm-rows, .sl-profile-facts .sl-pane-body, dialog.sl-modal[open]',
        # The row list and the dialog in the administrative theme, which carries no profile facts and no filter card of the changelog
        '.sl-fm-win .sl-fm-rows, dialog.sl-modal[open]',
        # The row of insertion ways, the tag list of a profile and a chip row of a Node list window: three rows that wrap at one gap, in screens that never meet
        '.sl-fm-win .sl-fm-as, .sl-node-head-sorts, .sl-profile-tags',
        # The typing surface of the vendor's editor beside the own split of the window: both take the height their frame leaves and may shrink inside it
        '.sl-div-form .sl-div-item:has(.toastui-editor-defaultUI) .toastui-editor-main, .sl-fm-win .sl-fm-split',
        # A file of the browser, a node of its tree and a queued file of the window: three names cut off at one line, which is need
        '.sl-fm-name > a, .sl-fm-node > span:last-child, .sl-fm-win .sl-fm-job-name span',
        # One drawing under two vendor names that cannot share a rule: an engine drops a whole selector list with a pseudo-element it does not know
        '.sl-pres-gallery-controls > input::-moz-range-track, .sl-pres-gallery-controls > input::-webkit-slider-runnable-track',
    ],

    # A shared selector whose themes hold different properties, with the reason; the key is the `@media context` and the selector joined by two spaces
    'divergent' => [
        '.sl-metric' =>
            'admin draws the line and the corner of every frame beside a window in the one selector list of .sl-pane, from the tokens of the window; the '
            .'window of aurora shares its rule with a block, ground and shade included, which a tile does not take, so its tile keeps a frame of its own',
        '.sl-preview' =>
            'admin draws the line and the corner of a preview in the one selector list of .sl-pane, from the tokens of the window; the window of aurora '
            .'shares its rule with a block, ground and shade included, which a preview does not take, so its preview keeps a frame of its own',
        '.sl-msg-card' =>
            'both messages read the line, the corner and the shade of the window; admin takes the line and the corner in the one selector list of '
            .'.sl-pane, aurora writes them in the rule of the message, since its window shares its rule with a block and carries a ground the message '
            .'does not take',
        '.sl-metric-name' =>
            'admin shares the capitals of the name with the heads of its windows in one selector list, and the head of a window of aurora is a semibold name, '
            .'not capitals, so its name of a tile carries them in its own rule; the face, the size and the colour are the same',
        # The window of the series, one class in two sets: the head of the panel is mono capitals over a rule, the head of the site an icon on a plate
        '.sl-pane' =>
            'the window of the site lifts under the pointer, so it carries the transition of its frame and its shade, which the window of the panel never '
            .'changes; the panel positions its window in this rule, the site leaves that to the light of a frame, which a window of a settings grid does '
            .'not take since it holds a non-modal dialog',
        '.sl-pane-cap' =>
            'the head of the panel is capitals over a solid rule and a beam crosses it, so it carries the rule and is positioned and clipped; the head of '
            .'the site is parted from the body by its plate and has no rule, and wraps its chips under a long name on a phone',
        '.sl-pane-cap > .bi' =>
            'the icon of a head of the site stands on a plate as large as a chip in the tone of its category; the icon of a head of the panel is a bare '
            .'glyph, sized and toned',
        '.sl-pane-title' =>
            'the name of a panel window takes its type from the list of capitals it shares with the meta and is cut with an ellipsis on one line; the name '
            .'of a site window carries its own semibold type, takes the room the chips leave and wraps inside it',
        '.sl-pane-chips' =>
            'in the panel the chips take the room the facts of a head leave and close it at the right; on the site the name takes that room, so the chips '
            .'are as wide as they are',
        '.sl-pane-fold' =>
            'the plus of the panel is pushed to the right by an auto margin and takes its tone and its hand from the glyph of sl-plus; on the site the '
            .'growing name pushes it and the fold names its tone and its hand itself',
        '.sl-pane-fold::before' =>
            'the panel draws the plus with the glyph of sl-plus, which this rule only resizes and frees of its margin; the site has no such glyph - its '
            .'sl-plus wraps an icon element - so the fold draws the glyph of the icon font itself',
        '.sl-pane-body' =>
            'the body of a panel window is a column a board may stretch, with rows of the form canon inside; the body of a site window is the grid of two '
            .'tracks its form rows take by subgrid and the container those rows fold on',
        # A shorthand resets every longhand it leaves out, so `list-style: disc outside` fixes the type where the longhands leave it alone
        'ul' =>
            'admin leaves list-style-type to the browser so a nested list changes its mark - disc, then circle, then square - '
            .'and aurora fixes it at a disc. The shorthand cannot express the first: writing it flattened 82 nested marks in admin',
        'body' =>
            'the page shell, which canon does not cover: the panel fills the viewport it owns and the site sets a floor of nothing on a document whose '
            .'width the content decides. layouts and pages are outside canon for the same reason',
        'thead tr th[data-sort-method="none"]' =>
            'admin resets the padding its own sort arrow reserved; aurora reserves a wider one and never resets it, because no aurora table carries a column '
            .'the sorter is told to skip',
        '.sl-but' =>
            'two different controls under one name: the panel button is a bordered rectangle that inherits the form font, the site button is a pill with '
            .'a bevel, its own height and its own type. Every property aurora adds is that pill; giving the panel the same twenty declarations would make '
            .'the admin look like the site, which is the one thing this batch may not do',
        '.sl-dimmed' =>
            'what each theme dims is a different thing: the panel dims a menu row that is off and pulls its text to the border tone, because an inactive '
            .'row is chrome the reader is not meant to read; the site dims content a reader may still read - a comment awaiting approval, a message '
            .'already opened, an action the reader may not take - and only lowers it, because pulling body text to the border tone would take it under AA',
        '.sl-tip' =>
            'the panel hint is a glyph the admin draws itself - its own box, tone, size and transition - while the site puts the hint on whatever element '
            .'carries it and only pushes the next one away. One is a control, the other a modifier',
        '.sl-tip > .sl-float-panel' =>
            'the whole floating panel is defined here in aurora and on .sl-float-panel in admin; the two carry the same declarations under two selectors, '
            .'so the tool sees one side as empty. Moving either would change which rule wins over the placement rule',
        '.sl-float-panel::after' =>
            'the arrow of the panel is drawn against a border in admin, which needs a drop-shadow to sit on it; aurora gives the panel a muted border and '
            .'paints the shadow on the two contexts that show one, so the shared rule carries none',
        '.sl-float.sl-float-up > .sl-float-panel::after' =>
            'the flipped half of the same arrow, and the same reason',
        '.sl-editor-pal-cap' =>
            'admin sets the type of the caption once, in the rule it shares with the caption of the file manager and the heads of the tree of the site '
            .'builder, so the tool sees the admin side without it; aurora has the palette caption alone and keeps its type on the rule',
        '.sl-chip' =>
            'the panel chip is a count badge with a minimum width and a bold micro type; the site chip is a label with an icon, its own gap and a pointer '
            .'transition. They share a name and a shape and nothing else',
        '.sl-toast' =>
            'one notice, two looks by the owner\x27s answer of 2026-10-19: the panel notice is a flash alert inside a fixed host and takes the alert\x27s '
            .'box, the site notice is the fixed inverse pill that carries its own place, fill and fade',
        '.sl-dial' =>
            'the speed dial is two mechanisms: in admin an absolutely placed row that grows its items in place, in aurora an inline toggle with an '
            .'absolutely placed fan. Everything below follows from that, and the two were built that way on purpose',
        '.sl-dial.sl-open, .sl-dial:hover' =>
            'the open dial: admin lifts a whole row onto a surface, aurora raises one fan above the page',
        '.sl-dial-toggle, .sl-dial-item' =>
            'aurora\'s dial opens on a click and says so with a pointer; admin\'s opens on hover',
        '.sl-dial.sl-open .sl-dial-toggle, .sl-dial:hover .sl-dial-toggle' =>
            'the same, and the site\'s toggle carries the text that reads on its fill',
        '.sl-dial .sl-dial-item' =>
            'the resting item: admin collapses its width to nothing, aurora parks it behind the toggle',
        '.sl-dial.sl-open .sl-dial-item, .sl-dial:hover .sl-dial-item' =>
            'the opened item, the other half of the same two mechanisms',
        '.sl-bulk-bar' =>
            'the panel bar is a strip inside a list, drawn with one rule above it; the site bar is a card of its own with a border and a radius, standing '
            .'away from what it acts on',
        '.sl-alert' =>
            'the panel notice is one line high with its text justified in the theme\'s text tone; the site notice is a block that lifts off the page. The '
            .'tint law and the tone are shared, the geometry is each theme\'s own',
        '.sl-alert::before' =>
            'the glyph of the notice: the panel spells the weight its icon font needs beside a reset that would otherwise bolden it, the site nudges it '
            .'down to sit on the first line of a block',
        '.sl-alert-flash' =>
            'the flash of the panel springs in, and is placed and faded as a whole; the site flash only collapses its height, because it sits in a '
            .'column that already holds its place',
        '.sl-alert-flash-bar' =>
            'the countdown: the panel draws it as a ring centred on the tick, a circle whose dash runs out, the site gives the bar a height and '
            .'fills it',
        '.sl-pager' =>
            'one markup, two layouts: the site pager is a centred column with a rule above it, standing between the list and the page, its line under '
            .'the row; the panel pager is a row inside a list foot that has already laid it out, and wraps its line under the row only when the row is full',
        '.sl-pager-info' =>
            'the site centres the page line under the row; the panel pushes it to the right edge of the row on one line, where the panel always printed it',
        '.sl-pager-tip kbd' =>
            'the panel draws the plate of a key in one rule with the number of its rows picker (.sl-pager-rows-key), which the site has not, and '
            .'adds here only what a key alone needs; the site draws the whole plate in this rule',
        '.sl-but-mini' =>
            'the site\'s mini button is a real button element and resets the appearance the browser gives one; in admin the same chip is a link',
        '.sl-but-mini.sl-is-muted' =>
            'the muted chip is inert on the site and says so with the pointer; in admin it is not clickable to begin with',
        '.sl-geo-flag img' =>
            'the panel prints a flag as a block at icon size with its ratio free; the site prints it inline beside text at the smaller step',
        '.sl-progress-line div' =>
            'the site fills its bar in front of the reader, because a poll is answered on the page it is drawn on; the panel bar is a reading of '
            .'something already counted',
        '.sl-tabs-nav' =>
            'the panel tab strip separates its tabs, the site\'s lets them touch and carries the gap on the item',
        '.sl-tabs-item' =>
            'the same, from the item\'s side: the site tab is a list item that has to lose its bullet and hold its own gap',
        '.sl-tabs-link' =>
            'two tabs: the panel tab is a bevelled folder with a minimum height, the site tab a bold block with its own type and a pointer transition. '
            .'The strip is shared, the tab is not',
        '.sl-tabs-content' =>
            'the panel drops its panel straight under the strip with one gap; the site draws it as a surface with a border, a ground and its own padding',
        '@media (max-width: 900px) .sl-value-row' =>
            'the fold follows the mechanism: the panel row is a flex box, so folding it is display block and a caption that gives up its fixed width; '
            .'the site row is two grid tracks, so folding it is one track. There is no property set that expresses both',
        '.sl-value-row' =>
            'both read-only rows put the caption left and the value right; the panel builds the pair out of a flex box whose caption carries the width, '
            .'the site out of two grid tracks. Both collapse to one track on a narrow screen, and the panel row did not until it was given a name of its own',
        '.sl-value-label' =>
            'both captions are muted; the panel caption carries the width and the top padding of its flex row, the site caption sits in a grid track '
            .'that gives it both',
        '.sl-session-action' =>
            'the site gives the action its own vertical room inside the grid cell; in the panel the row already has it',
        '.sl-knob' =>
            'the panel gauge is a dashboard figure with room under it; the site gauge is a fixed track in a flex row. The size, the stroke and the track '
            .'are values, the flex and the margin are the place each one stands in',
        '.sl-code' =>
            'the site sets a code fragment in italic because it quotes the source inside running text; the panel prints it as a block',
        '.sl-mode' =>
            'the panel puts the mode switch after the last toolbar item and needs the gap; the site puts it in a row that already spaces its children',
        '.sl-msg-foot' =>
            'the site holds the message foot to the card\'s own width, because the message page is a card centred on a wide page; the panel message fills '
            .'the shell it is in',
        '.sl-dial.sl-dial-point' =>
            'the pointed dial: in admin a row that stops wrapping and closes its gap, on the site the switch from an inline dial to an absolutely placed '
            .'one. The two mechanisms again',
        '.sl-cockpit-plate' =>
            'one lamp, two roles: in the panel a button that opens the signals of its checks, reset as a button and centred by its float; on the '
            .'presentation a figure standing straight in the grid of the rings, which nothing presses. The glass, the comet and the rows are the same',
        '.sl-cockpit-plate::before' =>
            'the panel lamp carries two layers, the comet and the pulse ring of a warning, and declares their box once for both; the site lamp shows '
            .'every check passed, has the comet alone and declares its box on it',
        '.sl-cockpit-bars > i' =>
            'a bar of the panel carries the level of its own check, which the poll changes, and runs into its new colour; every bar of the presentation '
            .'is a passed check in the colour of its lamp, which nothing changes',
        '.sl-menu-btn' =>
            'one toggle of the drawer, two heads: the panel draws the bordered box in a rule joined with its menu tools and keeps here the hiding with '
            .'the padding and the tone; the site hides it in a rule joined with its scrim and cross and keeps here the whole pill beside the login '
            .'pills of its header, with its place at the end of that row',
        '.sl-menu-btn .bi' =>
            'the site glyph takes line height 1, as the glyphs of its round actions do, so the icon font adds no leading inside the pill; the panel '
            .'glyph is only sized',
        '@media (max-width: 900px) .sl-menu-close' =>
            'the panel cross is a square tool of the top row beside the search of the menu and takes its width there; the site cross is a round action '
            .'over the menu column, sized by sl-circle-action, so it places itself at the end of the column with its own ground',
    ],

    # What a directory has to hold before the runtime and the tests accept it as a theme; an entry names its gate, or nobody dares delete it
    'skeleton' => [
        # Demanded of every theme by checkThemeAssets() in core/system.php, which the runtime calls before it selects one and which asks getThemeFaults() for the list
        'any' => [
            'theme.json' => 'checkThemeAssets: the manifest, whose `api` names the contract version the theme meets and whose `version` is its own',
            'assets/css/base.css' => 'checkThemeAssets: the API block, the marker and the element styles - the one file a new theme edits',
            'assets/css/theme.css' => 'checkThemeAssets: the components, holding no literal visual value',
            'assets/vendor/bootstrap-icons/css/bootstrap-icons.min.css' => 'checkThemeAssets: the icon face every component draws its glyph from',
            'assets/vendor/bootstrap-icons/css/fonts/bootstrap-icons.woff2' => 'checkThemeAssets: the font file that stylesheet points at',
            'images/avatars/system/user.svg' => 'checkThemeAssets: the avatar a member falls back to',
            'images/avatars/system/guest.svg' => 'checkThemeAssets: the avatar a visitor falls back to',
            'images/avatars/system/deleted.svg' => 'checkThemeAssets: the avatar a removed account falls back to',
            'images/avatars/presets/' => 'checkThemeAssets: the directory the avatar picker offers, which may be empty but must exist',
        ],
        # Demanded of a frontend theme by TemplateValidationTest, which is why the admin package passes without them
        'frontend' => [
            'fragments/title.html' => 'TemplateValidationTest: the title of a module page',
            'partials/content-list.html' => 'TemplateValidationTest: the list a module renders its rows into',
            'partials/node/view.html' => 'TemplateValidationTest: the single record a module opens',
            'pages/module.html' => 'TemplateValidationTest: the page shell a module is drawn in',
            'layouts/app.html' => 'TemplateValidationTest: the document every ordinary page opens',
        ],
        # Demanded per editor manifest that declares a `theme` block, which is a list the plugin owns rather than the theme
        'editor' => [
            'assets/editors/<id>/skin.css' => 'checkThemeAssets: required when the manifest declares `skin`, and held to the same zero as the theme CSS',
            'partials/<name>.html' => 'checkThemeAssets: one file per name the manifest lists under `partials`',
        ],
    ],

    # The directories a shared template name is canon in; layouts and pages stay out, because the shells of a panel and a site differ by nature
    'canon' => ['fragments', 'partials'],

    # Templates of one name whose files differ, each with the answer of a call-site audit; a blind merge drops data or changes what is escaped
    'templates' => [
        'fragments/alert.html' =>
            'the fading flash notice is the panel alone: is_flash with alert_attr are what place it, fade it and start its countdown, and the site shows the same '
            .'one-time notice of getFlashHtml() as a plain notice at the top of its content. Under that the panel prints the text as handed and the site wraps it in '
            .'a paragraph, because the site notice is a block of running text and the panel notice is one line - the same split the .sl-alert rules already carry',
        'fragments/block-content.html' =>
            'a class map, and the map is each theme own vocabulary: one named container of the panel alone against twelve of the site alone, with the four they share '
            .'spelled the same way. Unifying means one theme emitting class names nothing in it styles, which is how a dead class enters a package hundreds of '
            .'themes are copied from',
        'fragments/button.html' =>
            'the panel needs a real button element whenever a value is posted under a name, because an input carries its value and not its label; the site has no '
            .'such caller and stays on the input it has always drawn. On top of that the panel picks a tone class per button and the site has one button, so the '
            .'ladder that reads the tone flags has nothing to map to there',
        'fragments/checkbox.html' =>
            'the same box under two form systems: the panel wraps it in the label class its radio uses and can set a code sample beside the text, the site wraps '
            .'it in a bare label and carries a plain shape that takes no class at all. The check-all hook is the one thing both spell, and they spell it '
            .'the same way',
        'fragments/dial.html' =>
            'two mechanisms under one name, which the .sl-dial rules already answer for: the panel dial drives the file manager through data-sl-fm-act, -file, -arg '
            .'and -run, and the site dial swaps a fragment over htmx with its own target, swap and CSRF header. Neither set is inert in the other theme - each is '
            .'the half of the dial that theme is built on',
        'fragments/dock.html' =>
            'one producer, getAdminDock(), and one mechanism, dock.js, under two menus: the panel menu marks its own sections and opens the palette of Ctrl+K, '
            .'the site menu marks the page it stands on, carries the queue the panel keeps in its bell and opens all the sections with a star each, since the site '
            .'has no palette, and keeps a place of its own by data-sl-dock-site. The keys of the two are one set and each theme draws its half',
        'fragments/editor-sheet.html' =>
            'the page of a preview wears the shell of its theme: the panel draws a check box under .sl-admin-shell, and only the site shows a private message',
        'fragments/inline-badge.html' =>
            'two badge vocabularies: twelve names the panel maps and eighteen the site does, with the two status names alone in both. The site badge tells a reader '
            .'what a topic is - new, hot, closed, moderated - and carries the glyph for it; the panel badge tells a moderator what a record is. A union would be '
            .'twenty-eight branches of which each theme reaches its own half',
        'fragments/input.html' =>
            'the field look is where the two themes part: the site gives every input one sl-field class and modifies it, the panel names the context the input sits '
            .'in instead - a config row, a ratings day box, a translation target. The keys do not collide and no producer sets one the other theme '
            .'knows, so this is two class maps and not one contract spelled twice',
        'fragments/link.html' =>
            'the largest of the two vocabularies: eleven names the panel maps against thirty-three the site does, and not one is in both. The site link is the '
            .'whole card, cart, category and login language of a public page; the panel link is a row action. This is the pair the plan measured at over a hundred '
            .'lines, and it is two contracts rather than one contract with two spellings',
        'fragments/pane-cap.html' =>
            'one head in two sets. The panel head names its window with an h2 and may carry facts, a meta figure, a live chip PHP built and the plus of '
            .'a chain; the site head is an h3 unless its level or is_plain says other, takes a marked or a linked name, an id and a hint, draws the icon and the id of a chip '
            .'and its own live mark, and its plus may be born open. The classes, the order of the parts and the hooks of the fold are the same',
        'fragments/pane.html' =>
            'the panel window is a part of a board: it may fill its row, carry a second half, a live box and the next window of a chain, and it folds '
            .'closed; the site window may be the one of the warnings and folds open or closed by is_open. The frame, the head and the folding body are '
            .'the same',
        'fragments/pager-keys.html' =>
            'one key tip under one pager: the panel adds the keys of a canon list - rows, pick, edit, search, quick jump, the fold of the menu - and draws the tip '
            .'alone over and under a list without pages, where no arrow key turns a page; the site has no list keys and names only the two arrows',
        'fragments/pager-rows.html' =>
            'the range of the page line under two owners: in the panel it is the chip of the rows per page, a float with the ladder, the own number and the '
            .'way back to the default of the module, fed by getTplAdminList() alone; the site has no personal number of rows and keeps the plain range',
        'fragments/popover.html' =>
            'the hint is a control in the panel and a modifier on the site, which the .sl-tip rules already answer for: the panel draws the glyph itself and gives '
            .'the whole thing a nav element, the site wraps the glyph in its own span so the hint can sit on whatever element carries it. The note under the panel '
            .'hint has no producer on the site',
        'fragments/post-button.html' =>
            'a post button of the panel weighs by its role - the next step, a check that changes nothing, a step that cannot be undone - as the buttons of an '
            .'update and its rollback do; the site posts only the actions of an alert and a plain button, has no step of that weight and no red button to draw it',
        'fragments/select-options.html' =>
            'the loop over the options and their groups is the same; the site prints the label of a group in its bold sl-label and the panel leaves a group '
            .'to the browser, so the one difference is that class',
        'fragments/select.html' =>
            'both selects draw their options from data through select-options; the panel names the context it sits in - a config row, an inline gap, a picture '
            .'it replaces - and the site gives every select the one sl-field class with its account variant. Two class maps, and no producer crosses them',
        'fragments/span.html' =>
            'one flag in the panel against twenty-two on the site. The site span is the chip language of a public page - price, reads, votes, cart total, the four '
            .'message markers - each carrying its own glyph; the panel span is a drag handle and a few text tones. The hidden and dimmed names are the one thing '
            .'both spell, and after this batch they spell it the same way',
        'fragments/table-row.html' =>
            'two row contracts: the panel row takes cells already rendered and adds the sort and grouping hooks its tables need, the site row builds its own cells '
            .'from a list and knows what a status lamp, a link, an avatar and a forum figure are, because the row is where a public list decides what a record '
            .'looks like; the panel decides that in the module',
        'fragments/table.html' =>
            'the panel table is one shape - a sortable list inside a card, optionally unwrapped - and the site table is three: a plain table, a list that may sort and a '
            .'form table. The site also splits on an open flag so a looped row lands inside the tbody, which the panel has no producer for. The head is the same split '
            .'again: ready markup in the panel, a column list on the site',
        'fragments/tabs-link.html' =>
            'one link with one extra in the panel: a tab that opens a pane in place carries the dot of the form canon, which marks a pane holding '
            .'unsaved changes; the site asks nothing before a form is left, so its tab has no dot to show and no constant to read it from',
        'fragments/textarea.html' =>
            'the same field split as the input: the site gives every textarea sl-field and marks the one the editor mounts on, the panel names the config row '
            .'instead. The site also lets the name be absent, because an editor area posts through the control it is mounted in',
        'fragments/toast.html' =>
            'the template slaed.js clones for every notice: the panel clones a flash alert with its countdown ring and a close button into a fixed host, the '
            .'site clones the pill with its two tone icons into a bare live region. The hooks the script reads - the text, Undo, the tone - are the same',
        'fragments/voting-view.html' =>
            'the result row of a poll: the panel prints the answer and its share as a header over the bar, the site draws the leading answer with a trophy and '
            .'hangs the raw counts on the element as data attributes for the live swap to read. One producer feeds both and passes is_lead either way',
        'partials/block-sidebar.html' =>
            'the panel sidebar block is a div with an h3 that collapses on a slide and carries an icon and the two collapse glyphs; the site block is a section '
            .'with an h2 in the head of a window and its bare icon, because a heading rank follows the document it sits in and the two documents are the '
            .'page shells canon does not cover. The collapse hook is the same name in both',
        'partials/div.html' =>
            'the panel container knows what it is wrapping - a menu grid, a collapsible - and the site container is a div '
            .'with an id, a title and at most one of two classes. The row form differs the same way: the panel includes its own row fragment, the site writes the '
            .'row inline',
        'partials/foot-controls.html' =>
            'the panel foot carries three links the site foot does not draw - the brand link, the debug switch and the link to the top, which the site never showed '
            .'- and prints the generation time before the licence, where the site prints it after. One producer feeds both and hands every key to each, so the order '
            .'and the three extra links are what each theme chose to draw',
        'partials/preview.html' =>
            'the panel draws its preview inside the sl-box card every panel block sits in, and the site has no such card at all - sl-box appears nowhere in its '
            .'CSS. Everything inside the wrapper is already byte-identical, so this entry is the wrapper and nothing else',
        'partials/voting-widget.html' =>
            'the site widget is live - it re-fetches itself on a timer, closes itself when the poll ends and picks its heading rank from where it stands; the panel '
            .'widget is a still section with a fixed h4. The one producer hands both themes poll_id and token and the panel file draws neither, which is safe only '
            .'while has_form is false there: a poll form posted from the panel theme would carry no id and no CSRF token',
    ],

    # PHP the markup scan skips, each with the reason it is not a leftover
    'markup' => [
        # The scan reached zero, so --markup exits non-zero on the next hardcoded class, inline style or HTML tag
        'limit' => 0,
        'exclude' => [
            '/lang/' => 'a language file defines translated sentences, one file per locale; markup inside a sentence is part of that text and moves '
                .'with the translation, not with a fragment. This is the general case of the RSS feed document the plan already excluded',
            'config/filetype.php' => 'attachment templates edited by the administrator through admin/modules/uploads.php: user data that happens to be markup',
            'core/apply.php' => 'the executor of an installation runs while the files move, so no core, theme or template may load; it answers its few pages on the '
                .'static shell of public/error.html, whose classes it reuses',
            'core/rescue.php' => 'the rescuer of an installation must work when the core or the package is broken, so it loads nothing either and answers on the '
                .'same static shell of public/error.html',
        ],
    ],
];
