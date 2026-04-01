<?php
// pages/login/auth.php
session_start();
require_once '../../backend/db_connection.php';

$action = $_POST['action'] ?? '';

if ($action === 'register') {
    $displayName = $_POST['display_name'] ?? '';
    $email = $_POST['email'] ?? '';
    $password = $_POST['password'] ?? '';
    $confirmPassword = $_POST['confirm_password'] ?? '';

    if ($password !== $confirmPassword) {
        header("Location: login.html?error=password_mismatch");
        exit();
    }

    // Hash password
    $hashedPassword = password_hash($password, PASSWORD_DEFAULT);

    try {
        $stmt = $db->prepare("INSERT INTO users (display_name, email, password) VALUES (:name, :email, :pass)");
        $stmt->execute([
            ':name' => $displayName,
            ':email' => $email,
            ':pass' => $hashedPassword
        ]);
        header("Location: login.html?success=registered");
        exit();
    } catch (PDOException $e) {
        if ($e->getCode() == 23000) {
            header("Location: login.html?error=email_exists");
        } else {
            header("Location: login.html?error=registration_failed");
        }
        exit();
    }

} elseif ($action === 'login') {
    $email = $_POST['email'] ?? '';
    $password = $_POST['password'] ?? '';

    $stmt = $db->prepare("SELECT * FROM users WHERE email = :email");
    $stmt->execute([':email' => $email]);
    $user = $stmt->fetch(PDO::FETCH_ASSOC);

    if ($user && password_verify($password, $user['password'])) {
        session_regenerate_id(true);
        $_SESSION['user_id'] = $user['id'];
        $_SESSION['user_name'] = $user['display_name'];
        header("Location: ../../pages/home/home.html"); // Redirect to home
        exit();
    } else {
        header("Location: login.html?error=invalid_credentials");
        exit();
    }
}
