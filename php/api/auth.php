<?php
/**
 * Authentication API for Sweet Dreams Bakery
 * Handles user login, registration, and logout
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

require_once '../models/User.php';

// Get request method
$request_method = $_SERVER['REQUEST_METHOD'];

// Initialize User object
$user = new User();

switch($request_method) {
    case 'POST':
        // Get posted data
        $data = json_decode(file_get_contents("php://input"));
        
        if(isset($data->action)) {
            switch($data->action) {
                case 'register':
                    handleRegister($user, $data);
                    break;
                    
                case 'login':
                    handleLogin($user, $data);
                    break;
                    
                case 'logout':
                    handleLogout($user, $data);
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
                case 'check':
                    handleCheckAuth($user, $_GET);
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
        
    default:
        http_response_code(405);
        echo json_encode(array("message" => "Method not allowed"));
        break;
}

/**
 * Handle user registration
 */
function handleRegister($user, $data) {
    // Validate required fields
    if(empty($data->full_name) || empty($data->email) || empty($data->password)) {
        http_response_code(400);
        echo json_encode(array(
            "success" => false,
            "message" => "Full name, email, and password are required"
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
    
    // Validate password length
    if(strlen($data->password) < 6) {
        http_response_code(400);
        echo json_encode(array(
            "success" => false,
            "message" => "Password must be at least 6 characters"
        ));
        return;
    }
    
    // Check if user already exists
    if($user->emailExists($data->email)) {
        http_response_code(400);
        echo json_encode(array(
            "success" => false,
            "message" => "User with this email already exists"
        ));
        return;
    }
    
    // Set user properties
    $user->full_name = $data->full_name;
    $user->email = $data->email;
    $user->password = $data->password;
    $user->phone_number = $data->phone_number ?? null;
    
    // Create user
    if($user->create()) {
        http_response_code(201);
        echo json_encode(array(
            "success" => true,
            "message" => "User registered successfully! You can now login.",
            "user_id" => $user->id
        ));
    } else {
        http_response_code(500);
        echo json_encode(array(
            "success" => false,
            "message" => "Unable to register user"
        ));
    }
}

/**
 * Handle user login
 */
function handleLogin($user, $data) {
    // Validate required fields
    if(empty($data->email) || empty($data->password)) {
        http_response_code(400);
        echo json_encode(array(
            "success" => false,
            "message" => "Email and password are required"
        ));
        return;
    }
    
    // Attempt login
    $result = $user->login($data->email, $data->password);
    
    if($result['success']) {
        http_response_code(200);
        echo json_encode($result);
    } else {
        http_response_code(401);
        echo json_encode($result);
    }
}

/**
 * Handle user logout
 */
function handleLogout($user, $data) {
    if(empty($data->user_id)) {
        http_response_code(400);
        echo json_encode(array(
            "success" => false,
            "message" => "User ID is required"
        ));
        return;
    }
    
    if($user->logout($data->user_id)) {
        http_response_code(200);
        echo json_encode(array(
            "success" => true,
            "message" => "Logged out successfully"
        ));
    } else {
        http_response_code(500);
        echo json_encode(array(
            "success" => false,
            "message" => "Unable to logout"
        ));
    }
}

/**
 * Check authentication status
 */
function handleCheckAuth($user, $params) {
    if(empty($params['user_id'])) {
        http_response_code(400);
        echo json_encode(array(
            "success" => false,
            "message" => "User ID is required"
        ));
        return;
    }
    
    $user_data = $user->getUserById($params['user_id']);
    
    if($user_data) {
        http_response_code(200);
        echo json_encode(array(
            "success" => true,
            "user" => $user_data
        ));
    } else {
        http_response_code(404);
        echo json_encode(array(
            "success" => false,
            "message" => "User not found"
        ));
    }
}
?> 