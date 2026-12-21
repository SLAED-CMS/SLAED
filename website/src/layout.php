<?php
# Author: Eduard Laas
# 2005 - 2026 SLAED
# License: MIT
# Website: slaed.net

# The one shell of every page: build.php hands it $site and $page, the template walks them and writes the markup
$say = fn (string $text): string => getSafeText(getLangText($text));
?>
<!DOCTYPE html>
<html lang="<?= DOC_LANG ?>" data-table="<?= $say('Table') ?>" data-sprite="<?= getSafeText(DOC_ICONS) ?>">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title><?= getSafeText($page['head']) ?></title>
<meta name="description" content="<?= getSafeText($page['description']) ?>">
<?php if ($page['robots'] !== ''): ?>
<meta name="robots" content="<?= getSafeText($page['robots']) ?>">
<?php endif ?>
<?php if ($page['canonical'] !== ''): ?>
<link rel="canonical" href="<?= getSafeText($page['canonical']) ?>">
<?php foreach ($site['langs'] as $lang => $item): ?>
<link rel="alternate" hreflang="<?= $lang ?>" href="<?= getSafeText($item['base'].$page['url']) ?>">
<?php endforeach ?>
<link rel="alternate" hreflang="x-default" href="<?= getSafeText($site['langs']['en']['base'].$page['url']) ?>">
<?php endif ?>
<meta name="theme-color" content="#ffffff" media="(prefers-color-scheme: light)">
<meta name="theme-color" content="#111827" media="(prefers-color-scheme: dark)">
<meta property="og:type" content="<?= $page['kind'] === 'home' ? 'website' : 'article' ?>">
<meta property="og:site_name" content="<?= getSafeText($site['name']) ?>">
<meta property="og:title" content="<?= getSafeText($page['title']) ?>">
<meta property="og:description" content="<?= getSafeText($page['description']) ?>">
<?php if ($page['canonical'] !== ''): ?>
<meta property="og:url" content="<?= getSafeText($page['canonical']) ?>">
<?php endif ?>
<meta property="og:image" content="<?= getSafeText($site['base'].$page['social']) ?>">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="<?= getSafeText($site['name'].($page['area'] !== '' ? ': '.$page['area'] : '')) ?>">
<meta property="og:locale" content="<?= $site['langs'][DOC_LANG]['locale'] ?>">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:site" content="@slaed_cms">
<link rel="icon" href="/favicon.ico" sizes="32x32">
<link rel="icon" href="/favicon.svg" type="image/svg+xml">
<link rel="apple-touch-icon" href="/apple-touch-icon.png">
<link rel="preload" href="/assets/magistral.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="<?= getSafeText($site['css']) ?>">
<script><?= $site['boot'] ?></script>
<script src="<?= getSafeText($site['js']) ?>" defer></script>
<?php foreach ($page['ld'] as $data): ?>
<script type="application/ld+json"><?= $data ?></script>
<?php endforeach ?>
</head>
<body>
<a class="sl-skip" href="#main"><?= $say('Skip to content') ?></a>
<header class="sl-top">
  <div class="sl-wrap">
    <button class="sl-act sl-menu" type="button" aria-controls="sl-side" aria-expanded="false"
      aria-label="<?= $say('Open navigation') ?>" data-open="<?= $say('Open navigation') ?>" data-close="<?= $say('Close navigation') ?>"><?= getIconHtml('list') ?></button>
    <a class="sl-brand" href="/">
      <img class="sl-day" src="/assets/img/logo.svg" width="98" height="30" alt="SLAED CMS">
      <img class="sl-night" src="/assets/img/logo-band.svg" width="97" height="30" alt="SLAED CMS"><span><?= $say('Docs') ?></span>
    </a>
    <button class="sl-find" type="button" data-search title="<?= $say('Search docs') ?>" aria-keyshortcuts="Control+K Meta+K">
      <?= getIconHtml('search') ?><span><?= $say('Search docs') ?></span><kbd data-keys aria-hidden="true"><?= $say('Ctrl K') ?></kbd>
    </button>
    <div class="sl-tools">
<?php include __DIR__.'/tools.php' ?>
    </div>
  </div>
</header>
<?php if ($page['band'] !== ''): ?>
<section class="sl-band<?= $page['kind'] === 'home' ? ' sl-band-home' : '' ?>" aria-labelledby="sl-band-title">
  <div class="sl-wrap">
    <p class="sl-band-title" id="sl-band-title"><?= getSafeText($page['band']) ?></p>
    <p class="sl-band-note"><?= getSafeText($site['version'].' '.$site['code']) ?></p>
  </div>
</section>
<?php endif ?>
<div class="sl-page<?= $page['kind'] === 'doc' ? '' : ' sl-page-solo' ?>">
  <nav class="sl-side" id="sl-side" aria-label="<?= $say('Documentation') ?>">
<?php foreach ($page['nav'] as $group): ?>
    <div class="sl-nav-group">
      <p class="sl-nav-title"><?= getIconHtml($group['icon']) ?><?= getSafeText($group['title']) ?></p>
<?php foreach ($group['parts'] as $part): ?>
<?php if ($part['title'] !== ''): ?>
      <p class="sl-nav-part"><?= getSafeText($part['title']) ?></p>
<?php endif ?>
      <ul class="sl-nav-list">
<?php foreach ($part['items'] as $item): ?>
        <li><a href="<?= getSafeText($item['url']) ?>"<?= $item['here'] ? ' aria-current="page"' : '' ?>><?= getSafeText($item['label']) ?></a></li>
<?php endforeach ?>
      </ul>
<?php endforeach ?>
    </div>
<?php endforeach ?>
    <div class="sl-side-more">
<?php include __DIR__.'/tools.php' ?>
    </div>
  </nav>
  <div class="sl-scrim"></div>
<?php if ($page['kind'] === 'doc'): ?>
  <main class="sl-main" id="main">
    <article class="sl-doc<?= $page['toc'] === [] ? ' sl-doc-solo' : '' ?>">
      <header class="sl-head">
        <nav class="sl-crumbs" aria-label="<?= $say('Breadcrumbs') ?>">
          <ol>
<?php foreach ($page['crumbs'] as $item): ?>
<?php if ($item['url'] !== ''): ?>
            <li><a href="<?= getSafeText($item['url']) ?>"><?= getSafeText($item['label']) ?></a></li>
<?php else: ?>
            <li aria-current="page"><?= getSafeText($item['label']) ?></li>
<?php endif ?>
<?php endforeach ?>
          </ol>
        </nav>
        <h1><?= getSafeText($page['title']) ?></h1>
<?php if ($page['lead'] !== ''): ?>
        <p class="sl-lead"><?= $page['lead'] ?></p>
<?php endif ?>
<?php if ($page['pills'] !== []): ?>
        <ul class="sl-meta">
<?php foreach ($page['pills'] as $num => $item): ?>
          <li><span class="sl-pill<?= $num === 0 ? ' sl-pill-main' : '' ?>"><?= getSafeText($item) ?></span></li>
<?php endforeach ?>
<?php if (($page['access'] ?? '') === 'full'): ?>
<?php $note = $say('The section is open to an administrator with full access') ?>
          <li><a class="sl-pill" href="/administrators.html#permissions" title="<?= $note ?>"><?= $say('Full access only') ?></a></li>
<?php endif ?>
        </ul>
<?php endif ?>
      </header>
<?php if ($page['toc'] !== []): ?>
      <nav class="sl-toc" aria-label="<?= $say('On this page') ?>" data-parts="<?= count($page['toc']) ?>">
        <details open>
          <summary><?= $say('On this page') ?> <span class="sl-toc-count">01 / <?= sprintf('%02d', count($page['toc'])) ?></span><?= getIconHtml('chevron-down') ?></summary>
          <div class="sl-toc-bar"><i></i></div>
          <ol>
<?php foreach ($page['toc'] as $num => $item): ?>
            <li><a href="#<?= getSafeText($item['id']) ?>" data-part="<?= $num + 1 ?>"><?= getSafeText($item['label']) ?></a>
<?php if ($item['subs'] !== []): ?>
              <ol>
<?php foreach ($item['subs'] as $sub): ?>
                <li><a href="#<?= getSafeText($sub['id']) ?>" data-part="<?= $num + 1 ?>"><?= getSafeText($sub['label']) ?></a></li>
<?php endforeach ?>
              </ol>
<?php endif ?>
            </li>
<?php endforeach ?>
          </ol>
        </details>
        <script>if (!matchMedia('(min-width: 1281px)').matches) document.currentScript.previousElementSibling.open = false;</script>
      </nav>
<?php endif ?>
      <div class="sl-prose">
<?= $page['body'] ?>
      </div>
      <footer class="sl-doc-foot">
<?php if ($page['prev'] !== '' || $page['next'] !== ''): ?>
        <nav class="sl-pager" aria-label="<?= $say('Previous and next page') ?>">
<?php foreach (array_filter([$page['prev'], $page['next']]) as $card): ?>
          <?= $card."\n" ?>
<?php endforeach ?>
        </nav>
<?php endif ?>
        <div class="sl-help">
          <p><?= sprintf($say('Something unclear? Ask in %s.'), '<a href="'.getSafeText($site['talk']).'">GitHub Discussions</a>') ?></p>
<?php if ($page['edit'] !== ''): ?>
          <a href="<?= getSafeText($page['edit']) ?>"><?= getIconHtml('pencil-square') ?><?= $say('Suggest an edit') ?></a>
<?php endif ?>
        </div>
      </footer>
    </article>
  </main>
<?php else: ?>
  <main class="sl-home-main" id="main">
<?= $page['body'] ?>
  </main>
<?php endif ?>
</div>
<footer class="sl-foot">
  <div class="sl-wrap sl-foot-grid">
    <div class="sl-foot-brand">
      <div class="sl-foot-about">
        <img src="/assets/img/logo-band.svg" width="112" height="35" alt="SLAED CMS" loading="lazy">
        <p><?= $say('A free, open source system for building websites and running them in the browser.') ?></p>
      </div>
      <p class="sl-foot-release">
        <span class="sl-pill sl-pill-main"><?= $say('Version') ?> <?= getSafeText($site['version'].' «'.$site['code'].'»') ?></span>
        <span class="sl-pill"><?= getSafeText($site['stage']) ?></span>
      </p>
      <ul class="sl-foot-social">
<?php foreach ($site['community'] as $item): ?>
        <li>
          <a href="<?= getSafeText($item['url']) ?>" aria-label="<?= getSafeText($item['label']) ?>" title="<?= getSafeText($item['label']) ?>">
            <?= getIconHtml($item['icon']) ?>
          </a>
        </li>
<?php endforeach ?>
      </ul>
      <div class="sl-madein" title="<?= $say('Official SLAED trademark in Germany') ?>">
        <img src="/assets/img/flag-de.svg" alt="<?= $say('Official registration of the SLAED brand in Germany') ?>" width="63" height="42" loading="lazy">
        <span>Made<br>in<br>Germany</span>
      </div>
    </div>
    <nav class="sl-foot-map" aria-label="<?= $say('Sections') ?>">
<?php foreach ($site['foot'] as $group): ?>
      <div>
        <h2><?= getSafeText($group['title']) ?></h2>
        <ul>
<?php foreach ($group['links'] as $item): ?>
          <li><a href="<?= getSafeText($item['url']) ?>"><?= getSafeText($item['label']) ?></a></li>
<?php endforeach ?>
        </ul>
      </div>
<?php endforeach ?>
    </nav>
    <div class="sl-foot-tech">
      <h2><?= $say('Built with') ?></h2>
      <ul class="sl-tiles">
<?php foreach ($site['tech'] as $id => $item): ?>
        <li>
          <a href="<?= getSafeText($item['url']) ?>" title="<?= getSafeText($item['title']) ?>">
            <img src="/assets/img/tech/<?= getSafeText($id) ?>.svg" alt="<?= getSafeText($item['title']) ?>" width="74" height="74" loading="lazy">
            <img src="/assets/img/tech/<?= getSafeText($id) ?>-color.svg" alt="" width="74" height="74" loading="lazy">
          </a>
        </li>
<?php endforeach ?>
      </ul>
    </div>
  </div>
  <div class="sl-foot-base">
    <div class="sl-wrap">
      <p>© 2005–<?= getSafeText($site['year']) ?> SLAED. <?= $say('Released under the MIT License.') ?></p>
      <p><?= $say('Documentation for SLAED CMS') ?> <?= getSafeText($site['version'].' «'.$site['code'].'»') ?></p>
    </div>
  </div>
</footer>
<p class="sl-live" role="status"></p>
<dialog class="sl-search" id="sl-search" aria-label="<?= $say('Search the documentation') ?>" data-index="<?= getSafeText($site['index']) ?>">
  <div class="sl-search-bar">
    <?= getIconHtml('search') ?>
    <input type="search" placeholder="<?= $say('Search the documentation') ?>" aria-label="<?= $say('Search the documentation') ?>" role="combobox"
      aria-expanded="true" aria-controls="sl-hits" aria-autocomplete="list" autocomplete="off" spellcheck="false">
    <form method="dialog"><button class="sl-act" type="submit" aria-label="<?= $say('Close search') ?>"><?= getIconHtml('x-lg') ?></button></form>
  </div>
  <p class="sl-hits-note" aria-live="polite" data-top="<?= $say('Popular pages') ?>" data-none="<?= $say('Nothing found for “%s”. Try another word.') ?>"
    data-part="<?= $say('No page has all these words. These come closest.') ?>"
    data-fail="<?= $say('The search could not load. Check your connection and try again.') ?>"></p>
  <div class="sl-hits" id="sl-hits" role="listbox" aria-label="<?= $say('Results') ?>"></div>
  <div class="sl-search-foot">
    <span><kbd>↑</kbd><kbd>↓</kbd> <?= $say('Move') ?></span>
    <span><kbd>Enter</kbd> <?= $say('Open') ?></span>
    <span><kbd>Esc</kbd> <?= $say('Close') ?></span>
    <a class="sl-search-more" href="/search.html"><?= $say('Search page') ?></a>
  </div>
</dialog>
</body>
</html>
