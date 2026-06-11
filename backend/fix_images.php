<?php


$host = '127.0.0.1';
$db   = 'car_rental_db';
$user = 'root';
$pass = '';

try {
    $pdo = new PDO("mysql:host=$host;dbname=$db;charset=utf8mb4", $user, $pass);
    $pdo->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);

    $updates = [
        
        14 => 'https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?w=800&q=80',
        
        13 => 'https://images.unsplash.com/photo-1605559424843-9e4c228bf1c2?w=800&q=80',
    ];

    $stmt = $pdo->prepare("UPDATE cars SET image_url = ? WHERE id = ?");

    foreach ($updates as $id => $url) {
        $stmt->execute([$url, $id]);
        echo "Updated car id $id => $url\n";
    }

    echo "\nDone! Verifying:\n";
    $check = $pdo->query("SELECT id, brand, model, image_url FROM cars WHERE id IN (13, 14)");
    foreach ($check as $row) {
        echo "  ID {$row['id']}: {$row['brand']} {$row['model']} => {$row['image_url']}\n";
    }
} catch (PDOException $e) {
    echo "Error: " . $e->getMessage() . "\n";
}
