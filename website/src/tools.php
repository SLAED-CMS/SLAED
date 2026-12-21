<?php
# Author: Eduard Laas
# 2005 - 2026 SLAED
# License: MIT
# Website: slaed.net

# The scheme switch, the link to the repository and the download button: in the header, and in the drawer on small screens
?>
      <div class="sl-seg" role="group" aria-label="<?= $say('Color scheme') ?>">
        <button type="button" data-scheme="light" aria-pressed="false" aria-label="<?= $say('Light') ?>" title="<?= $say('Light') ?>"><?= getIconHtml('sun') ?></button>
        <button type="button" data-scheme="system" aria-pressed="true" aria-label="<?= $say('System') ?>" title="<?= $say('System') ?>"><?= getIconHtml('circle-half') ?></button>
        <button type="button" data-scheme="dark" aria-pressed="false" aria-label="<?= $say('Dark') ?>" title="<?= $say('Dark') ?>"><?= getIconHtml('moon-stars') ?></button>
      </div>
<?php foreach ($site['langs'] as $lang => $item): ?>
<?php if ($lang !== DOC_LANG): ?>
<?php $href = getSafeText($item['base'].($page['kind'] === 'lost' ? '/' : $page['url'])) ?>
      <a class="sl-act sl-lang" href="<?= $href ?>" lang="<?= $lang ?>" hreflang="<?= $lang ?>" title="<?= getSafeText($item['name']) ?>"><?= strtoupper($lang) ?></a>
<?php endif ?>
<?php endforeach ?>
      <a class="sl-act sl-gh" href="<?= getSafeText($site['repo']) ?>" aria-label="<?= $say('SLAED CMS on GitHub') ?>" title="<?= $say('SLAED CMS on GitHub') ?>">
        <?= getIconHtml('github') ?>
      </a>
      <a class="sl-btn sl-btn-main" href="/installation.html#download"><?= getIconHtml('download') ?><?= $say('Download') ?></a>
