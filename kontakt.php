<?php
if ($_SERVER["REQUEST_METHOD"] == "POST") {
    $name = htmlspecialchars($_POST["name"]);
    $email = htmlspecialchars($_POST["email"]);
    $message = htmlspecialchars($_POST["message"]);

    $to = "info@unf-art.de"; // Deine E-Mail-Adresse
    $subject = "Neue Kontaktanfrage";
    $headers = "From: " . $email . "\r\n";
    $headers .= "Reply-To: " . $email . "\r\n";
    $headers .= "Content-Type: text/plain; charset=UTF-8\r\n";

    $body = "Name: $name\n";
    $body .= "E-Mail: $email\n\n";
    $body .= "Nachricht:\n$message\n";

    if (mail($to, $subject, $body, $headers)) {
        echo "Danke! Deine Nachricht wurde gesendet.";
    } else {
        echo "Fehler beim Senden der Nachricht.";
    }
}
?>
