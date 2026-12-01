<?php
// Copy to config.php outside public_html. Never upload credentials to GitHub.
return [
    'environment' => 'production',
    'dsn' => 'mysql:host=localhost;dbname=YOUR_DATABASE;charset=utf8mb4',
    'db_user' => 'YOUR_DATABASE_USER',
    'db_password' => 'YOUR_DATABASE_PASSWORD',
    'secure_cookies' => true,
    'session_path' => __DIR__ . '/var/sessions',
];
