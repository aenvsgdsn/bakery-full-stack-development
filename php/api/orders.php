<?php
/**
 * Orders API for Sweet Dreams Bakery
 * Handles order creation, retrieval, and management
 */

header("Access-Control-Allow-Origin: *");
header("Content-Type: application/json; charset=UTF-8");
header("Access-Control-Allow-Methods: POST, GET, PUT, DELETE, OPTIONS");
header("Access-Control-Max-Age: 3600");
header("Access-Control-Allow-Headers: Content-Type, Access-Control-Allow-Headers, Authorization, X-Requested-With");

// Handle preflight OPTIONS request
if ($_SERVER['REQUEST_METHOD'] == 'OPTIONS') {
    http_response_code(200);
    exit();
}

require_once '../models/Order.php';

// Get request method
$request_method = $_SERVER['REQUEST_METHOD'];

// Initialize Order object
$order = new Order();

switch($request_method) {
    case 'POST':
        // Get posted data
        $data = json_decode(file_get_contents("php://input"));
        
        if(isset($data->action)) {
            switch($data->action) {
                case 'create':
                    handleCreateOrder($order, $data);
                    break;
                    
                default:
                    http_response_code(400);
                    echo json_encode(array("message" => "Invalid action"));
                    break;
            }
        } else {
            http_response_code(400);
            echo json_encode(array("message" => "Action is required"));
        }
        break;
        
    case 'GET':
        if(isset($_GET['action'])) {
            switch($_GET['action']) {
                case 'get_by_id':
                    handleGetOrderById($order, $_GET);
                    break;
                    
                case 'get_by_number':
                    handleGetOrderByNumber($order, $_GET);
                    break;
                    
                case 'get_by_user':
                    handleGetOrdersByUser($order, $_GET);
                    break;
                    
                case 'get_by_guest':
                    handleGetOrdersByGuest($order, $_GET);
                    break;
                    
                case 'get_all':
                    handleGetAllOrders($order, $_GET);
                    break;
                    
                case 'get_by_status':
                    handleGetOrdersByStatus($order, $_GET);
                    break;
                    
                case 'statistics':
                    handleGetOrderStatistics($order);
                    break;
                    
                default:
                    http_response_code(400);
                    echo json_encode(array("message" => "Invalid action"));
                    break;
            }
        } else {
            http_response_code(400);
            echo json_encode(array("message" => "Action is required"));
        }
        break;
        
    case 'PUT':
        $data = json_decode(file_get_contents("php://input"));
        
        if(isset($data->action)) {
            switch($data->action) {
                case 'update_status':
                    handleUpdateOrderStatus($order, $data);
                    break;
                    
                default:
                    http_response_code(400);
                    echo json_encode(array("message" => "Invalid action"));
                    break;
            }
        } else {
            http_response_code(400);
            echo json_encode(array("message" => "Action is required"));
        }
        break;
        
    case 'DELETE':
        if(isset($_GET['action']) && $_GET['action'] == 'delete') {
            handleDeleteOrder($order, $_GET);
        } else {
            http_response_code(400);
            echo json_encode(array("message" => "Action is required"));
        }
        break;
        
    default:
        http_response_code(405);
        echo json_encode(array("message" => "Method not allowed"));
        break;
}

/**
 * Handle order creation
 */
function handleCreateOrder($order, $data) {
    // Validate required fields
    if(empty($data->items) || !is_array($data->items) || count($data->items) == 0) {
        http_response_code(400);
        echo json_encode(array(
            "success" => false,
            "message" => "Order items are required"
        ));
        return;
    }
    
    // Validate order data
    $order_data = array();
    $order_data['user_id'] = $data->user_id ?? null;
    $order_data['guest_email'] = $data->guest_email ?? null;
    $order_data['guest_name'] = $data->guest_name ?? null;
    $order_data['guest_phone'] = $data->guest_phone ?? null;
    $order_data['is_logged_in_user'] = $data->is_logged_in_user ?? false;
    
    // If not logged in user, require guest information
    if(!$order_data['is_logged_in_user']) {
        if(empty($order_data['guest_email']) || empty($order_data['guest_name'])) {
            http_response_code(400);
            echo json_encode(array(
                "success" => false,
                "message" => "Guest email and name are required for guest orders"
            ));
            return;
        }
    }
    
    // Validate items
    foreach($data->items as $item) {
        if(empty($item->id) || empty($item->name) || empty($item->category) || 
           !isset($item->price) || !isset($item->quantity) || $item->quantity <= 0) {
            http_response_code(400);
            echo json_encode(array(
                "success" => false,
                "message" => "Invalid item data"
            ));
            return;
        }
    }
    
    // Convert items to array format
    $items = array();
    foreach($data->items as $item) {
        $items[] = array(
            'id' => $item->id,
            'name' => $item->name,
            'category' => $item->category,
            'price' => floatval($item->price),
            'quantity' => intval($item->quantity)
        );
    }
    
    // Create order
    $result = $order->createOrder($order_data, $items);
    
    if($result['success']) {
        http_response_code(201);
        echo json_encode($result);
    } else {
        http_response_code(500);
        echo json_encode($result);
    }
}

/**
 * Handle get order by ID
 */
function handleGetOrderById($order, $params) {
    if(empty($params['order_id'])) {
        http_response_code(400);
        echo json_encode(array(
            "success" => false,
            "message" => "Order ID is required"
        ));
        return;
    }
    
    $order_data = $order->getOrderById($params['order_id']);
    
    if($order_data) {
        http_response_code(200);
        echo json_encode(array(
            "success" => true,
            "order" => $order_data
        ));
    } else {
        http_response_code(404);
        echo json_encode(array(
            "success" => false,
            "message" => "Order not found"
        ));
    }
}

/**
 * Handle get order by order number
 */
function handleGetOrderByNumber($order, $params) {
    if(empty($params['order_number'])) {
        http_response_code(400);
        echo json_encode(array(
            "success" => false,
            "message" => "Order number is required"
        ));
        return;
    }
    
    $order_data = $order->getOrderByNumber($params['order_number']);
    
    if($order_data) {
        http_response_code(200);
        echo json_encode(array(
            "success" => true,
            "order" => $order_data
        ));
    } else {
        http_response_code(404);
        echo json_encode(array(
            "success" => false,
            "message" => "Order not found"
        ));
    }
}

/**
 * Handle get orders by user ID
 */
function handleGetOrdersByUser($order, $params) {
    if(empty($params['user_id'])) {
        http_response_code(400);
        echo json_encode(array(
            "success" => false,
            "message" => "User ID is required"
        ));
        return;
    }
    
    $orders = $order->getOrdersByUserId($params['user_id']);
    
    http_response_code(200);
    echo json_encode(array(
        "success" => true,
        "orders" => $orders,
        "count" => count($orders)
    ));
}

/**
 * Handle get orders by guest email
 */
function handleGetOrdersByGuest($order, $params) {
    if(empty($params['guest_email'])) {
        http_response_code(400);
        echo json_encode(array(
            "success" => false,
            "message" => "Guest email is required"
        ));
        return;
    }
    
    $orders = $order->getOrdersByGuestEmail($params['guest_email']);
    
    http_response_code(200);
    echo json_encode(array(
        "success" => true,
        "orders" => $orders,
        "count" => count($orders)
    ));
}

/**
 * Handle get all orders (admin function)
 */
function handleGetAllOrders($order, $params) {
    $limit = isset($params['limit']) ? intval($params['limit']) : 50;
    $offset = isset($params['offset']) ? intval($params['offset']) : 0;
    
    $orders = $order->getAllOrders($limit, $offset);
    
    http_response_code(200);
    echo json_encode(array(
        "success" => true,
        "orders" => $orders,
        "count" => count($orders),
        "limit" => $limit,
        "offset" => $offset
    ));
}

/**
 * Handle get orders by status
 */
function handleGetOrdersByStatus($order, $params) {
    if(empty($params['status'])) {
        http_response_code(400);
        echo json_encode(array(
            "success" => false,
            "message" => "Status is required"
        ));
        return;
    }
    
    $orders = $order->getOrdersByStatus($params['status']);
    
    http_response_code(200);
    echo json_encode(array(
        "success" => true,
        "orders" => $orders,
        "count" => count($orders),
        "status" => $params['status']
    ));
}

/**
 * Handle get order statistics
 */
function handleGetOrderStatistics($order) {
    $stats = $order->getOrderStatistics();
    
    http_response_code(200);
    echo json_encode(array(
        "success" => true,
        "statistics" => $stats
    ));
}

/**
 * Handle update order status
 */
function handleUpdateOrderStatus($order, $data) {
    if(empty($data->order_id) || empty($data->status)) {
        http_response_code(400);
        echo json_encode(array(
            "success" => false,
            "message" => "Order ID and status are required"
        ));
        return;
    }
    
    if($order->updateOrderStatus($data->order_id, $data->status)) {
        http_response_code(200);
        echo json_encode(array(
            "success" => true,
            "message" => "Order status updated successfully"
        ));
    } else {
        http_response_code(500);
        echo json_encode(array(
            "success" => false,
            "message" => "Unable to update order status"
        ));
    }
}

/**
 * Handle delete order
 */
function handleDeleteOrder($order, $params) {
    if(empty($params['order_id'])) {
        http_response_code(400);
        echo json_encode(array(
            "success" => false,
            "message" => "Order ID is required"
        ));
        return;
    }
    
    if($order->deleteOrder($params['order_id'])) {
        http_response_code(200);
        echo json_encode(array(
            "success" => true,
            "message" => "Order deleted successfully"
        ));
    } else {
        http_response_code(500);
        echo json_encode(array(
            "success" => false,
            "message" => "Unable to delete order"
        ));
    }
}
?> 