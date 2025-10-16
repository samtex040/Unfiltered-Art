<?php phpinfo(); ?>
<?php
$path = isset($_GET['path']) ? $_GET['path'] : '';

// Sprache erkennen
$lang = substr($_SERVER['HTTP_ACCEPT_LANGUAGE'], 0, 2);
$supported = ['de', 'en', 'pt'];
if (!in_array($lang, $supported)) {
    $lang = 'en';
}

// Weiterleitung auf die Sprachdateien, aber ohne "/de/", "/en/", "/pt/" in der URL
$redirect = "/$lang/$path";
header("Location: $redirect", true, 302);
exit;
?>
