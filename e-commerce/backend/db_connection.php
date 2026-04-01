<?php
// backend/db_connection.php

// Path to the SQLite database file
$db_file = __DIR__ . '/ecommerce.db';

try {
    // Create (connect to) SQLite database in file
    $db = new PDO("sqlite:" . $db_file);
    // Set errormode to exceptions
    $db->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);
    // Create users table if it does not exist
    $query = "CREATE TABLE IF NOT EXISTS users (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                display_name TEXT NOT NULL,
                email TEXT NOT NULL UNIQUE,
                password TEXT NOT NULL,
                created_at DATETIME DEFAULT CURRENT_TIMESTAMP
              )";
    $db->exec($query);
} catch(PDOException $e) {
    // Print error message
    echo "Connection failed: " . $e->getMessage();
    exit();
}
