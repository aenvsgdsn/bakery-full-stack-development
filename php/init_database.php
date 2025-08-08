<?php
/**
 * Database Initialization Script for Sweet Dreams Bakery
 * Run this script to create the database and tables
 */

require_once 'config/database.php';

echo "=== Sweet Dreams Bakery Database Initialization ===\n\n";

try {
    // Initialize database
    $database = new Database();
    $database->initializeDatabase();
    
    echo "✅ Database initialization completed successfully!\n\n";
    
    // Test connection
    $conn = $database->getConnection();
    if($conn) {
        echo "✅ Database connection test successful!\n\n";
        
        // Show database info
        echo "📊 Database Information:\n";
        echo "- Database Name: sweet_dreams_bakery\n";
        echo "- Host: localhost\n";
        echo "- Tables Created:\n";
        echo "  - users\n";
        echo "  - orders\n";
        echo "  - order_items\n";
        echo "  - contact_messages\n\n";
        
        // Test table creation
        $tables = ['users', 'orders', 'order_items', 'contact_messages'];
        foreach($tables as $table) {
            $stmt = $conn->prepare("SHOW TABLES LIKE ?");
            $stmt->execute([$table]);
            if($stmt->rowCount() > 0) {
                echo "✅ Table '$table' exists\n";
            } else {
                echo "❌ Table '$table' not found\n";
            }
        }
        
        echo "\n🎉 Database setup is complete! You can now use the bakery website.\n";
        echo "\n📝 Next Steps:\n";
        echo "1. Start your web server (Apache/XAMPP/WAMP)\n";
        echo "2. Open the website in your browser\n";
        echo "3. Test the functionality\n";
        echo "4. Check the API endpoints:\n";
        echo "   - POST /php/api/auth.php (login/register)\n";
        echo "   - POST /php/api/orders.php (create orders)\n";
        echo "   - POST /php/api/contact.php (contact form)\n";
        
    } else {
        echo "❌ Database connection failed!\n";
    }
    
} catch(Exception $e) {
    echo "❌ Error: " . $e->getMessage() . "\n";
    echo "\n🔧 Troubleshooting:\n";
    echo "1. Make sure MySQL is running\n";
    echo "2. Check database credentials in config/database.php\n";
    echo "3. Ensure you have proper permissions\n";
    echo "4. Try running: mysql -u root -p\n";
}

echo "\n=== End of Initialization ===\n";
?> 