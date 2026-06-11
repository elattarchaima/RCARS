<?php
$host = '127.0.0.1';
$db   = 'car_rental_db';
$user = 'root';
$pass = '';

try {
    $pdo = new PDO("mysql:host=$host;dbname=$db;charset=utf8", $user, $pass);
    $pdo->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);
    
    $stmt = $pdo->query("SELECT id, brand, model, image_url FROM cars ORDER BY id LIMIT 20");
    $rows = $stmt->fetchAll(PDO::FETCH_ASSOC);
    
    echo "<h2>Cars in database ($db)</h2>";
    echo "<table border='1' cellpadding='8'>";
    echo "<tr><th>ID</th><th>Brand</th><th>Model</th><th>Image URL</th><th>Preview</th></tr>";
    foreach ($rows as $row) {
        $url = $row['image_url'] ?? '(null)';
        echo "<tr>";
        echo "<td>{$row['id']}</td>";
        echo "<td>{$row['brand']}</td>";
        echo "<td>{$row['model']}</td>";
        echo "<td style='max-width:400px;word-break:break-all;'>" . htmlspecialchars($url) . "</td>";
        echo "<td>";
        if ($row['image_url']) {
            echo "<img src='" . htmlspecialchars($row['image_url']) . "' width='80' onerror=\"this.src='';this.alt='BROKEN'\" />";
        } else {
            echo "No image";
        }
        echo "</td>";
        echo "</tr>";
    }
    echo "</table>";
    
    
    $stmt2 = $pdo->query("SELECT COUNT(*) as total, SUM(image_url IS NOT NULL AND image_url != '') as with_image FROM cars");
    $counts = $stmt2->fetch(PDO::FETCH_ASSOC);
    echo "<p>Total: {$counts['total']} | With image: {$counts['with_image']}</p>";
    
} catch (Exception $e) {
    echo "Error: " . $e->getMessage();
}
?>
