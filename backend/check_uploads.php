<?php
function listFiles($dir) {
    $files = array_diff(scandir($dir), array('.', '..'));
    foreach ($files as $file) {
        $path = $dir . '/' . $file;
        if (is_dir($path)) {
            listFiles($path);
        } else {
            echo $path . " (" . filesize($path) . " bytes)\n";
        }
    }
}

echo "=== WEB Storage Files ===\n";
listFiles(__DIR__ . '/storage');
