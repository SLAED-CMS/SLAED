<?php
# Author: Eduard Laas
# 2005 - 2026 SLAED
# License: MIT
# Website: slaed.net

# The scheme switch, the link to the repository and the download button: in the header, and in the drawer on small screens
?>
      <div class="sl-seg" role="group" aria-label="Color scheme">
        <button type="button" data-scheme="light" aria-pressed="false" aria-label="Light" title="Light"><?= getIconHtml('sun') ?></button>
        <button type="button" data-scheme="system" aria-pressed="true" aria-label="System" title="System"><?= getIconHtml('circle-half') ?></button>
        <button type="button" data-scheme="dark" aria-pressed="false" aria-label="Dark" title="Dark"><?= getIconHtml('moon-stars') ?></button>
      </div>
      <a class="sl-act sl-gh" href="<?= getSafeText($site['repo']) ?>" aria-label="SLAED CMS on GitHub" title="SLAED CMS on GitHub">
        <?= getIconHtml('github') ?>
      </a>
      <a class="sl-btn sl-btn-main" href="/installation.html#download"><?= getIconHtml('download') ?>Download</a>
