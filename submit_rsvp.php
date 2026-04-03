<?php
if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $name = htmlspecialchars($_POST['name'] ?? '');
    $email = htmlspecialchars($_POST['email'] ?? '');
    $attendance = htmlspecialchars($_POST['attendance'] ?? '');
    $message = htmlspecialchars($_POST['message'] ?? '');

    $to = 'kontakt@lauraemartin.cz';
    $subject = 'Nové potvrzení účasti na svatbu';
    $body = "Jméno: $name\n" .
            "E-mail: $email\n" .
            "Účast: $attendance\n" .
            "Zpráva: $message\n";

    $headers = "From: noreply@lauraemartin.cz\r\n";
    $headers .= "Reply-To: $email\r\n";

    if (mail($to, $subject, $body, $headers)) {
        echo 'Děkujeme! Vaše odpověď byla odeslána.';
    } else {
        echo 'Omlouváme se, při odesílání došlo k chybě.';
    }
} else {
    echo 'Neplatný požadavek.';
}
?>
