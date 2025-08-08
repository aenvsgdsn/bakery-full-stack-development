<?php
/**
 * Contact API for Sweet Dreams Bakery
 * Handles contact form submissions
 */

header("Access-Control-Allow-Origin: *");
header("Content-Type: application/json; charset=UTF-8");
header("Access-Control-Allow-Methods: POST, GET, OPTIONS");
header("Access-Control-Max-Age: 3600");
header("Access-Control-Allow-Headers: Content-Type, Access-Control-Allow-Headers, Authorization, X-Requested-With");

// Handle preflight OPTIONS request
if ($_SERVER['REQUEST_METHOD'] == 'OPTIONS') {
    http_response_code(200);
    exit();
}

require_once '../config/database.php';

// Get request method
$request_method = $_SERVER['REQUEST_METHOD'];

switch($request_method) {
    case 'POST':
        handleContactSubmission();
        break;
        
    case 'GET':
        if(isset($_GET['action']) && $_GET['action'] == 'get_messages') {
            handleGetContactMessages();
        } else {
            http_response_code(400);
            echo json_encode(array("message" => "Invalid action"));
        }
        break;
        
    default:
        http_response_code(405);
        echo json_encode(array("message" => "Method not allowed"));
        break;
}

/**
 * Handle contact form submission
 */
function handleContactSubmission() {
    // Get posted data
    $data = json_decode(file_get_contents("php://input"));
    
    // Validate required fields
    if(empty($data->name) || empty($data->email) || empty($data->subject) || empty($data->message)) {
        http_response_code(400);
        echo json_encode(array(
            "success" => false,
            "message" => "Name, email, subject, and message are required"
        ));
        return;
    }
    
    // Validate email format
    if(!filter_var($data->email, FILTER_VALIDATE_EMAIL)) {
        http_response_code(400);
        echo json_encode(array(
            "success" => false,
            "message" => "Invalid email format"
        ));
        return;
    }
    
    // Validate message length
    if(strlen($data->message) < 10) {
        http_response_code(400);
        echo json_encode(array(
            "success" => false,
            "message" => "Message must be at least 10 characters"
        ));
        return;
    }
    
    try {
        // Get database connection
        $database = new Database();
        $conn = $database->getConnection();
        
        // Prepare query
        $query = "INSERT INTO contact_messages 
                SET
                    name = :name,
                    email = :email,
                    phone = :phone,
                    subject = :subject,
                    message = :message";
        
        $stmt = $conn->prepare($query);
        
        // Sanitize data
        $name = htmlspecialchars(strip_tags($data->name));
        $email = htmlspecialchars(strip_tags($data->email));
        $phone = htmlspecialchars(strip_tags($data->phone ?? ''));
        $subject = htmlspecialchars(strip_tags($data->subject));
        $message = htmlspecialchars(strip_tags($data->message));
        
        // Bind parameters
        $stmt->bindParam(":name", $name);
        $stmt->bindParam(":email", $email);
        $stmt->bindParam(":phone", $phone);
        $stmt->bindParam(":subject", $subject);
        $stmt->bindParam(":message", $message);
        
        // Execute query
        if($stmt->execute()) {
            http_response_code(201);
            echo json_encode(array(
                "success" => true,
                "message" => "Thank you! Your message has been sent successfully. We'll get back to you soon!"
            ));
        } else {
            http_response_code(500);
            echo json_encode(array(
                "success" => false,
                "message" => "Unable to send message"
            ));
        }
        
    } catch(PDOException $exception) {
        http_response_code(500);
        echo json_encode(array(
            "success" => false,
            "message" => "Database error: " . $exception->getMessage()
        ));
    }
}

/**
 * Handle get contact messages (admin function)
 */
function handleGetContactMessages() {
    try {
        // Get database connection
        $database = new Database();
        $conn = $database->getConnection();
        
        // Get parameters
        $limit = isset($_GET['limit']) ? intval($_GET['limit']) : 50;
        $offset = isset($_GET['offset']) ? intval($_GET['offset']) : 0;
        
        // Prepare query
        $query = "SELECT * FROM contact_messages 
                ORDER BY created_at DESC 
                LIMIT :limit OFFSET :offset";
        
        $stmt = $conn->prepare($query);
        $stmt->bindParam(":limit", $limit, PDO::PARAM_INT);
        $stmt->bindParam(":offset", $offset, PDO::PARAM_INT);
        $stmt->execute();
        
        $messages = $stmt->fetchAll(PDO::FETCH_ASSOC);
        
        http_response_code(200);
        echo json_encode(array(
            "success" => true,
            "messages" => $messages,
            "count" => count($messages),
            "limit" => $limit,
            "offset" => $offset
        ));
        
    } catch(PDOException $exception) {
        http_response_code(500);
        echo json_encode(array(
            "success" => false,
            "message" => "Database error: " . $exception->getMessage()
        ));
    }
}
?> 