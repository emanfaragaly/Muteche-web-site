<?php
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Headers: Content-Type");
header("Access-Control-Allow-Methods: POST");
header("Content-Type: application/json");

require 'vendor/autoload.php';
use PHPMailer\PHPMailer\PHPMailer;
use PHPMailer\PHPMailer\Exception;

require __DIR__ . '/vendor/autoload.php';

$dotenv = Dotenv\Dotenv::createImmutable(__DIR__);
$dotenv->load();

$host = $_ENV['MAIL_HOST'];
$user = $_ENV['MAIL_USER'];
$pass = $_ENV['MAIL_PASS'];
$port = $_ENV['MAIL_PORT'];

echo "Connected successfully!";

if ($_SERVER["REQUEST_METHOD"] == "POST") {
    $data = json_decode(file_get_contents("php://input"), true);

    if (!$data) {
        echo json_encode(["success" => false, "message" => "No data received"]);
        exit;
    }

    $firstName = htmlspecialchars($data['firstName']);
    $lastName  = htmlspecialchars($data['lastName']);
    $email     = htmlspecialchars($data['email']);
    $message   = htmlspecialchars($data['message']);

    if (empty($firstName) || empty($lastName) || empty($email) || empty($message)) {
        echo json_encode(["success" => false, "message" => "Please fill in all required fields."]);
        exit;
    }

    if (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
        echo json_encode(["success" => false, "message" => "Invalid email format."]);
        exit;
    }

    $mail = new PHPMailer(true);

    try {
        $mail->isSMTP();
        $mail->Host       =$host;
        $mail->SMTPAuth   = true;
        $mail->Username   = $user;
        $mail->Password   = $pass;
        $mail->SMTPSecure = PHPMailer::ENCRYPTION_STARTTLS;
        $mail->Port       = $port ;

        $mail->setFrom($user, 'Website Contact Form');
        $mail->addAddress($user);
        $mail->addReplyTo($email, "$firstName $lastName");


        $mail->isHTML(false);
        $mail->Subject = "New Contact Form Message from $firstName $lastName";
        $mail->Body    = "Name: $firstName $lastName\nEmail: $email\n\nMessage:\n$message";

        $mail->send();
        echo json_encode(["success" => true, "message" => "Email sent successfully"]);
    } catch(Exception $e) {
        echo json_encode(["success" => false, "message" => "Mailer Error: {$mail->ErrorInfo}"]);
    }
} else {
    echo json_encode(["success" => false, "message" => "Invalid request"]);
}
