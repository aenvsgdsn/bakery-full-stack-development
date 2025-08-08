<?php
/**
 * Order Model for Sweet Dreams Bakery
 * Handles order processing and management
 */

require_once __DIR__ . '/../config/database.php';

class Order {
    private $conn;
    private $table_name = "orders";
    private $items_table = "order_items";

    // Order properties
    public $id;
    public $order_number;
    public $user_id;
    public $guest_email;
    public $guest_name;
    public $guest_phone;
    public $subtotal;
    public $discount_amount;
    public $total_amount;
    public $order_status;
    public $is_logged_in_user;
    public $created_at;
    public $updated_at;

    public function __construct() {
        $database = new Database();
        $this->conn = $database->getConnection();
    }

    /**
     * Generate unique order number
     * @return string
     */
    private function generateOrderNumber() {
        return "ORD-" . time() . "-" . rand(1000, 9999);
    }

    /**
     * Create new order
     * @param array $order_data
     * @param array $items
     * @return array
     */
    public function createOrder($order_data, $items) {
        try {
            $this->conn->beginTransaction();

            // Generate order number
            $this->order_number = $this->generateOrderNumber();
            
            // Set order data
            $this->user_id = $order_data['user_id'] ?? null;
            $this->guest_email = $order_data['guest_email'] ?? null;
            $this->guest_name = $order_data['guest_name'] ?? null;
            $this->guest_phone = $order_data['guest_phone'] ?? null;
            $this->is_logged_in_user = $order_data['is_logged_in_user'] ?? false;

            // Calculate totals
            $this->calculateTotals($items);

            // Insert order
            $query = "INSERT INTO " . $this->table_name . "
                    SET
                        order_number = :order_number,
                        user_id = :user_id,
                        guest_email = :guest_email,
                        guest_name = :guest_name,
                        guest_phone = :guest_phone,
                        subtotal = :subtotal,
                        discount_amount = :discount_amount,
                        total_amount = :total_amount,
                        is_logged_in_user = :is_logged_in_user";

            $stmt = $this->conn->prepare($query);

            $stmt->bindParam(":order_number", $this->order_number);
            $stmt->bindParam(":user_id", $this->user_id);
            $stmt->bindParam(":guest_email", $this->guest_email);
            $stmt->bindParam(":guest_name", $this->guest_name);
            $stmt->bindParam(":guest_phone", $this->guest_phone);
            $stmt->bindParam(":subtotal", $this->subtotal);
            $stmt->bindParam(":discount_amount", $this->discount_amount);
            $stmt->bindParam(":total_amount", $this->total_amount);
            $stmt->bindParam(":is_logged_in_user", $this->is_logged_in_user, PDO::PARAM_BOOL);

            if(!$stmt->execute()) {
                throw new Exception("Failed to create order");
            }

            $this->id = $this->conn->lastInsertId();

            // Insert order items
            if(!$this->insertOrderItems($items)) {
                throw new Exception("Failed to insert order items");
            }

            $this->conn->commit();

            return [
                'success' => true,
                'order_id' => $this->id,
                'order_number' => $this->order_number,
                'message' => 'Order created successfully!'
            ];

        } catch (Exception $e) {
            $this->conn->rollback();
            return [
                'success' => false,
                'message' => 'Order creation failed: ' . $e->getMessage()
            ];
        }
    }

    /**
     * Calculate order totals
     * @param array $items
     */
    private function calculateTotals($items) {
        $this->subtotal = 0;
        
        foreach($items as $item) {
            $this->subtotal += $item['price'] * $item['quantity'];
        }

        // Apply 5% discount for logged-in users
        if($this->is_logged_in_user) {
            $this->discount_amount = $this->subtotal * 0.05;
            $this->total_amount = $this->subtotal - $this->discount_amount;
        } else {
            $this->discount_amount = 0;
            $this->total_amount = $this->subtotal;
        }
    }

    /**
     * Insert order items
     * @param array $items
     * @return bool
     */
    private function insertOrderItems($items) {
        $query = "INSERT INTO " . $this->items_table . "
                SET
                    order_id = :order_id,
                    product_id = :product_id,
                    product_name = :product_name,
                    product_category = :product_category,
                    quantity = :quantity,
                    unit_price = :unit_price,
                    total_price = :total_price";

        $stmt = $this->conn->prepare($query);

        foreach($items as $item) {
            $total_price = $item['price'] * $item['quantity'];
            
            $stmt->bindParam(":order_id", $this->id);
            $stmt->bindParam(":product_id", $item['id']);
            $stmt->bindParam(":product_name", $item['name']);
            $stmt->bindParam(":product_category", $item['category']);
            $stmt->bindParam(":quantity", $item['quantity']);
            $stmt->bindParam(":unit_price", $item['price']);
            $stmt->bindParam(":total_price", $total_price);

            if(!$stmt->execute()) {
                return false;
            }
        }
        return true;
    }

    /**
     * Get order by ID
     * @param int $order_id
     * @return array|null
     */
    public function getOrderById($order_id) {
        $query = "SELECT o.*, u.full_name as user_name, u.email as user_email
                FROM " . $this->table_name . " o
                LEFT JOIN users u ON o.user_id = u.id
                WHERE o.id = :order_id";

        $stmt = $this->conn->prepare($query);
        $stmt->bindParam(":order_id", $order_id);
        $stmt->execute();

        if($stmt->rowCount() > 0) {
            $order = $stmt->fetch(PDO::FETCH_ASSOC);
            $order['items'] = $this->getOrderItems($order_id);
            return $order;
        }
        return null;
    }

    /**
     * Get order by order number
     * @param string $order_number
     * @return array|null
     */
    public function getOrderByNumber($order_number) {
        $query = "SELECT o.*, u.full_name as user_name, u.email as user_email
                FROM " . $this->table_name . " o
                LEFT JOIN users u ON o.user_id = u.id
                WHERE o.order_number = :order_number";

        $stmt = $this->conn->prepare($query);
        $stmt->bindParam(":order_number", $order_number);
        $stmt->execute();

        if($stmt->rowCount() > 0) {
            $order = $stmt->fetch(PDO::FETCH_ASSOC);
            $order['items'] = $this->getOrderItems($order['id']);
            return $order;
        }
        return null;
    }

    /**
     * Get order items
     * @param int $order_id
     * @return array
     */
    private function getOrderItems($order_id) {
        $query = "SELECT * FROM " . $this->items_table . " WHERE order_id = :order_id";
        $stmt = $this->conn->prepare($query);
        $stmt->bindParam(":order_id", $order_id);
        $stmt->execute();

        return $stmt->fetchAll(PDO::FETCH_ASSOC);
    }

    /**
     * Get orders by user ID
     * @param int $user_id
     * @return array
     */
    public function getOrdersByUserId($user_id) {
        $query = "SELECT * FROM " . $this->table_name . " 
                WHERE user_id = :user_id 
                ORDER BY created_at DESC";

        $stmt = $this->conn->prepare($query);
        $stmt->bindParam(":user_id", $user_id);
        $stmt->execute();

        return $stmt->fetchAll(PDO::FETCH_ASSOC);
    }

    /**
     * Get orders by guest email
     * @param string $guest_email
     * @return array
     */
    public function getOrdersByGuestEmail($guest_email) {
        $query = "SELECT * FROM " . $this->table_name . " 
                WHERE guest_email = :guest_email 
                ORDER BY created_at DESC";

        $stmt = $this->conn->prepare($query);
        $stmt->bindParam(":guest_email", $guest_email);
        $stmt->execute();

        return $stmt->fetchAll(PDO::FETCH_ASSOC);
    }

    /**
     * Update order status
     * @param int $order_id
     * @param string $status
     * @return bool
     */
    public function updateOrderStatus($order_id, $status) {
        $valid_statuses = ['pending', 'confirmed', 'preparing', 'ready', 'completed', 'cancelled'];
        
        if(!in_array($status, $valid_statuses)) {
            return false;
        }

        $query = "UPDATE " . $this->table_name . "
                SET order_status = :status
                WHERE id = :order_id";

        $stmt = $this->conn->prepare($query);
        $stmt->bindParam(":status", $status);
        $stmt->bindParam(":order_id", $order_id);

        return $stmt->execute();
    }

    /**
     * Get all orders (admin function)
     * @param int $limit
     * @param int $offset
     * @return array
     */
    public function getAllOrders($limit = 50, $offset = 0) {
        $query = "SELECT o.*, u.full_name as user_name, u.email as user_email
                FROM " . $this->table_name . " o
                LEFT JOIN users u ON o.user_id = u.id
                ORDER BY o.created_at DESC
                LIMIT :limit OFFSET :offset";

        $stmt = $this->conn->prepare($query);
        $stmt->bindParam(":limit", $limit, PDO::PARAM_INT);
        $stmt->bindParam(":offset", $offset, PDO::PARAM_INT);
        $stmt->execute();

        return $stmt->fetchAll(PDO::FETCH_ASSOC);
    }

    /**
     * Get orders by status
     * @param string $status
     * @return array
     */
    public function getOrdersByStatus($status) {
        $query = "SELECT o.*, u.full_name as user_name, u.email as user_email
                FROM " . $this->table_name . " o
                LEFT JOIN users u ON o.user_id = u.id
                WHERE o.order_status = :status
                ORDER BY o.created_at DESC";

        $stmt = $this->conn->prepare($query);
        $stmt->bindParam(":status", $status);
        $stmt->execute();

        return $stmt->fetchAll(PDO::FETCH_ASSOC);
    }

    /**
     * Get order statistics
     * @return array
     */
    public function getOrderStatistics() {
        $stats = [];

        // Total orders
        $query = "SELECT COUNT(*) as total_orders FROM " . $this->table_name;
        $stmt = $this->conn->prepare($query);
        $stmt->execute();
        $stats['total_orders'] = $stmt->fetch(PDO::FETCH_ASSOC)['total_orders'];

        // Total revenue
        $query = "SELECT SUM(total_amount) as total_revenue FROM " . $this->table_name . " WHERE order_status != 'cancelled'";
        $stmt = $this->conn->prepare($query);
        $stmt->execute();
        $stats['total_revenue'] = $stmt->fetch(PDO::FETCH_ASSOC)['total_revenue'] ?? 0;

        // Orders by status
        $query = "SELECT order_status, COUNT(*) as count FROM " . $this->table_name . " GROUP BY order_status";
        $stmt = $this->conn->prepare($query);
        $stmt->execute();
        $stats['orders_by_status'] = $stmt->fetchAll(PDO::FETCH_ASSOC);

        // Recent orders (last 7 days)
        $query = "SELECT COUNT(*) as recent_orders FROM " . $this->table_name . " 
                WHERE created_at >= DATE_SUB(NOW(), INTERVAL 7 DAY)";
        $stmt = $this->conn->prepare($query);
        $stmt->execute();
        $stats['recent_orders'] = $stmt->fetch(PDO::FETCH_ASSOC)['recent_orders'];

        return $stats;
    }

    /**
     * Delete order (admin function)
     * @param int $order_id
     * @return bool
     */
    public function deleteOrder($order_id) {
        try {
            $this->conn->beginTransaction();

            // Delete order items first (due to foreign key constraint)
            $query = "DELETE FROM " . $this->items_table . " WHERE order_id = :order_id";
            $stmt = $this->conn->prepare($query);
            $stmt->bindParam(":order_id", $order_id);
            $stmt->execute();

            // Delete order
            $query = "DELETE FROM " . $this->table_name . " WHERE id = :order_id";
            $stmt = $this->conn->prepare($query);
            $stmt->bindParam(":order_id", $order_id);
            $stmt->execute();

            $this->conn->commit();
            return true;

        } catch (Exception $e) {
            $this->conn->rollback();
            return false;
        }
    }
}
?> 