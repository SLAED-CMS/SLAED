<?php
# Stubs to reduce false positives from bundled legacy libraries

class PclZip {
    # The constructor of the archive class, a stub for phpstan
    public function __construct(string $filename = '') {}
}

# The code of the last error of the archive library
function PclErrorCode(): int { return 0; }
# The text of the last error of the archive library
function PclErrorString(): string { return ''; }
# Set the last error of the archive library
function PclError(int $code, string $message = ''): void {}
# Clear the last error of the archive library
function PclErrorReset(): void {}
