<?php
$host = '127.0.0.1';
$db   = 'car_rental_db';
$user = 'root';
$pass = '';

try {
    $pdo = new PDO("mysql:host=$host;dbname=$db;charset=utf8", $user, $pass);
    $pdo->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);

    
    $existing = $pdo->query("SELECT COUNT(*) FROM cars")->fetchColumn();
    echo "<p>Existing cars: $existing</p>";

    
    $stmt = $pdo->query("SELECT id, brand, model, image_url, status FROM cars ORDER BY id");
    $cars = $stmt->fetchAll(PDO::FETCH_ASSOC);

    echo "<h2>Current Cars:</h2>";
    echo "<table border='1' cellpadding='6' style='border-collapse:collapse'>";
    echo "<tr><th>ID</th><th>Brand</th><th>Model</th><th>Image URL</th><th>Status</th></tr>";
    foreach ($cars as $car) {
        $url = $car['image_url'] ?? '(null)';
        echo "<tr><td>{$car['id']}</td><td>{$car['brand']}</td><td>{$car['model']}</td><td style='max-width:300px;word-break:break-all;'>" . htmlspecialchars($url) . "</td><td>{$car['status']}</td></tr>";
    }
    echo "</table>";

    
    $images = [
        1  => 'https://images.unsplash.com/photo-1555215695-3004980ad54e?w=800&auto=format',   
        2  => 'https://images.unsplash.com/photo-1544636331-e26879cd4d9b?w=800&auto=format',   
        3  => 'https://images.unsplash.com/photo-1622185135505-2d795003994a?w=800&auto=format', 
        4  => 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=800&auto=format', 
        5  => 'https://images.unsplash.com/photo-1603386329225-868f9b1ee6c9?w=800&auto=format', 
        6  => 'https://images.unsplash.com/photo-1580274455191-1c62238fa333?w=800&auto=format', 
        7  => 'https://images.unsplash.com/photo-1553440569-bcc63803a83d?w=800&auto=format',   
        8  => 'https://images.unsplash.com/photo-1542362567-b07e54358753?w=800&auto=format',   
        9  => 'https://images.unsplash.com/photo-1510991527099-ab64a8affdda?w=800&auto=format', 
        10 => 'https://images.unsplash.com/photo-1609521263047-f8f205293f24?w=800&auto=format', 
    ];

    $updated = 0;
    foreach ($cars as $car) {
        if (empty($car['image_url'])) {
            $idx = ($car['id'] % 10) ?: 10;
            $img = $images[$idx] ?? $images[1];
            $stmt = $pdo->prepare("UPDATE cars SET image_url = ? WHERE id = ?");
            $stmt->execute([$img, $car['id']]);
            $updated++;
        }
    }

    echo "<p style='color:green'><strong>Updated $updated cars with image URLs.</strong></p>";

    
    if ($existing == 0) {
        echo "<p>No cars found - inserting sample data...</p>";
        
        
        $userRow = $pdo->query("SELECT id FROM users LIMIT 1")->fetch(PDO::FETCH_ASSOC);
        $userId = $userRow ? $userRow['id'] : 1;

        $sampleCars = [
            ['Mercedes-Benz', 'AMG GT', 2023, 350, 'Gasoline', 'Automatic', 'The AMG GT is a high-performance sports car with breathtaking power and precision handling.', 'https://images.unsplash.com/photo-1555215695-3004980ad54e?w=800&auto=format', 'Paris, France', 'available'],
            ['Porsche', '911 Turbo S', 2023, 420, 'Gasoline', 'Automatic', 'An icon of performance engineering, the 911 Turbo S delivers 640 horsepower of pure exhilaration.', 'https://images.unsplash.com/photo-1544636331-e26879cd4d9b?w=800&auto=format', 'Munich, Germany', 'available'],
            ['Lamborghini', 'Huracán EVO', 2022, 580, 'Gasoline', 'Automatic', 'Raw, untamed supercar energy in a stunning aerodynamic package.', 'https://images.unsplash.com/photo-1622185135505-2d795003994a?w=800&auto=format', 'Milan, Italy', 'available'],
            ['Ferrari', '488 GTB', 2022, 650, 'Gasoline', 'Automatic', 'The prancing horse in its most refined form — a masterpiece of Italian engineering.', 'https://images.unsplash.com/photo-1580274455191-1c62238fa333?w=800&auto=format', 'Monaco', 'available'],
            ['Tesla', 'Model S Plaid', 2023, 280, 'Electric', 'Automatic', 'The fastest production car ever tested. Zero emissions, maximum performance.', 'https://images.unsplash.com/photo-1510991527099-ab64a8affdda?w=800&auto=format', 'Los Angeles, USA', 'available'],
            ['Bentley', 'Continental GT', 2023, 520, 'Gasoline', 'Automatic', 'Unmatched refinement meets formidable performance in this grand touring masterpiece.', 'https://images.unsplash.com/photo-1553440569-bcc63803a83d?w=800&auto=format', 'London, UK', 'available'],
            ['Rolls-Royce', 'Ghost', 2023, 750, 'Gasoline', 'Automatic', 'The pinnacle of automotive luxury. Every journey becomes a statement.', 'https://images.unsplash.com/photo-1603386329225-868f9b1ee6c9?w=800&auto=format', 'Dubai, UAE', 'available'],
            ['Audi', 'R8 V10', 2022, 380, 'Gasoline', 'Automatic', 'Mid-engine supercar with a naturally aspirated V10 that sings all the way to 8,700 rpm.', 'https://images.unsplash.com/photo-1603386329225-868f9b1ee6c9?w=800&auto=format', 'Berlin, Germany', 'available'],
            ['McLaren', '720S', 2022, 490, 'Gasoline', 'Automatic', 'Carbon fiber construction and a twin-turbo V8 make this a truly extraordinary machine.', 'https://images.unsplash.com/photo-1542362567-b07e54358753?w=800&auto=format', 'London, UK', 'available'],
            ['Range Rover', 'Autobiography', 2023, 310, 'Diesel', 'Automatic', 'Luxurious off-road capability meets sophisticated on-road comfort.', 'https://images.unsplash.com/photo-1609521263047-f8f205293f24?w=800&auto=format', 'Edinburgh, UK', 'available'],
        ];

        $insert = $pdo->prepare("INSERT INTO cars (user_id, brand, model, year, price_per_day, fuel_type, transmission, description, image_url, location, status, created_at, updated_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, NOW(), NOW())");
        foreach ($sampleCars as $c) {
            $insert->execute(array_merge([$userId], $c));
        }
        echo "<p style='color:green'>Inserted " . count($sampleCars) . " sample cars.</p>";
    }

    
    echo "<h2>Final Cars with Images:</h2>";
    $stmt2 = $pdo->query("SELECT id, brand, model, image_url FROM cars ORDER BY id");
    $finalCars = $stmt2->fetchAll(PDO::FETCH_ASSOC);
    echo "<table border='1' cellpadding='6' style='border-collapse:collapse'>";
    echo "<tr><th>ID</th><th>Brand</th><th>Model</th><th>Image</th></tr>";
    foreach ($finalCars as $car) {
        echo "<tr>";
        echo "<td>{$car['id']}</td><td>{$car['brand']}</td><td>{$car['model']}</td>";
        echo "<td>";
        if ($car['image_url']) {
            echo "<img src='" . htmlspecialchars($car['image_url']) . "' width='100' style='border-radius:4px' onerror=\"this.alt='BROKEN IMAGE';this.style.border='2px solid red'\" />";
        } else {
            echo "<em style='color:red'>No image</em>";
        }
        echo "</td>";
        echo "</tr>";
    }
    echo "</table>";

} catch (Exception $e) {
    echo "<p style='color:red'>Error: " . $e->getMessage() . "</p>";
}
?>
