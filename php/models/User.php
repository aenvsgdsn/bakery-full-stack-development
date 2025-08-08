<?php
/**
 * User Model for Sweet Dreams Bakery
 * Handles user authentication and management
 */

require_once __DIR__ . '/../config/database.php';

class User {
    private $conn;
    private $table_name = "users";

    // User properties
    public $id;
    public $full_name;
    public $email;
    public $password;
    public $phone_number;
    public $is_logged_in;
    public $created_at;
    public $last_login;

    public function __construct() {
        $database = new Database();
        $this->conn = $database->getConnection();
    }

    /**
     * Create new user
     * @return bool
     */
    public function create() {
        $query = "INSERT INTO " . $this->table_name . "
                SET
                    full_name = :full_name,
                    email = :email,
                    password = :password,
                    phone_number = :phone_number";

        $stmt = $this->conn->prepare($query);

        // Sanitize and hash password
        $this->full_name = htmlspecialchars(strip_tags($this->full_name));
        $this->email = htmlspecialchars(strip_tags($this->email));
        $this->password = password_hash($this->password, PASSWORD_DEFAULT);
        $this->phone_number = htmlspecialchars(strip_tags($this->phone_number));

        // Bind parameters
        $stmt->bindParam(":full_name", $this->full_name);
        $stmt->bindParam(":email", $this->email);
        $stmt->bindParam(":password", $this->password);
        $stmt->bindParam(":phone_number", $this->phone_number);

        if($stmt->execute()) {
            $this->id = $this->conn->lastInsertId();
            return true;
        }
        return false;
    }

    /**
     * Check if user exists by email
     * @param string $email
     * @return bool
     */
    public function emailExists($email) {
        $query = "SELECT id, full_name, email, password, phone_number, is_logged_in, created_at, last_login
                FROM " . $this->table_name . "
                WHERE email = :email
                LIMIT 0,1";

        $stmt = $this->conn->prepare($query);
        $stmt->bindParam(":email", $email);
        $stmt->execute();

        if($stmt->rowCount() > 0) {
            $row = $stmt->fetch(PDO::FETCH_ASSOC);
            $this->id = $row['id'];
            $this->full_name = $row['full_name'];
            $this->email = $row['email'];
            $this->password = $row['password'];
            $this->phone_number = $row['phone_number'];
            $this->is_logged_in = $row['is_logged_in'];
            $this->created_at = $row['created_at'];
            $this->last_login = $row['last_login'];
            return true;
        }
        return false;
    }

    /**
     * Authenticate user login
     * @param string $email
     * @param string $password
     * @return array
     */
    public function login($email, $password) {
        if($this->emailExists($email)) {
            if(password_verify($password, $this->password)) {
                // Update last login and login status
                $this->updateLoginStatus(true);
                
                return [
                    'success' => true,
                    'user' => [
                        'id' => $this->id,
                        'full_name' => $this->full_name,
                        'email' => $this->email,
                        'phone_number' => $this->phone_number,
                        'is_logged_in' => true
                    ],
                    'message' => 'Login successful! You now get 5% off!'
                ];
            } else {
                return [
                    'success' => false,
                    'message' => 'Invalid password'
                ];
            }
        } else {
            return [
                'success' => false,
                'message' => 'User not found'
            ];
        }
    }

    /**
     * Logout user
     * @param int $user_id
     * @return bool
     */
    public function logout($user_id) {
        $query = "UPDATE " . $this->table_name . "
                SET is_logged_in = FALSE
                WHERE id = :user_id";

        $stmt = $this->conn->prepare($query);
        $stmt->bindParam(":user_id", $user_id);

        return $stmt->execute();
    }

    /**
     * Update user login status
     * @param bool $is_logged_in
     * @return bool
     */
    private function updateLoginStatus($is_logged_in) {
        $query = "UPDATE " . $this->table_name . "
                SET 
                    is_logged_in = :is_logged_in,
                    last_login = CURRENT_TIMESTAMP
                WHERE id = :id";

        $stmt = $this->conn->prepare($query);
        $stmt->bindParam(":is_logged_in", $is_logged_in, PDO::PARAM_BOOL);
        $stmt->bindParam(":id", $this->id);

        return $stmt->execute();
    }

    /**
     * Get user by ID
     * @param int $user_id
     * @return array|null
     */
    public function getUserById($user_id) {
        $query = "SELECT id, full_name, email, phone_number, is_logged_in, created_at, last_login
                FROM " . $this->table_name . "
                WHERE id = :user_id";

        $stmt = $this->conn->prepare($query);
        $stmt->bindParam(":user_id", $user_id);
        $stmt->execute();

        if($stmt->rowCount() > 0) {
            return $stmt->fetch(PDO::FETCH_ASSOC);
        }
        return null;
    }

    /**
     * Update user profile
     * @param int $user_id
     * @param array $data
     * @return bool
     */
    public function updateProfile($user_id, $data) {
        $query = "UPDATE " . $this->table_name . "
                SET 
                    full_name = :full_name,
                    phone_number = :phone_number
                WHERE id = :user_id";

        $stmt = $this->conn->prepare($query);
        
        $full_name = htmlspecialchars(strip_tags($data['full_name']));
        $phone_number = htmlspecialchars(strip_tags($data['phone_number']));

        $stmt->bindParam(":full_name", $full_name);
        $stmt->bindParam(":phone_number", $phone_number);
        $stmt->bindParam(":user_id", $user_id);

        return $stmt->execute();
    }

    /**
     * Change user password
     * @param int $user_id
     * @param string $current_password
     * @param string $new_password
     * @return array
     */
    public function changePassword($user_id, $current_password, $new_password) {
        // First get current password
        $query = "SELECT password FROM " . $this->table_name . " WHERE id = :user_id";
        $stmt = $this->conn->prepare($query);
        $stmt->bindParam(":user_id", $user_id);
        $stmt->execute();

        if($stmt->rowCount() > 0) {
            $row = $stmt->fetch(PDO::FETCH_ASSOC);
            
            if(password_verify($current_password, $row['password'])) {
                // Update password
                $query = "UPDATE " . $this->table_name . "
                        SET password = :password
                        WHERE id = :user_id";

                $stmt = $this->conn->prepare($query);
                $hashed_password = password_hash($new_password, PASSWORD_DEFAULT);
                
                $stmt->bindParam(":password", $hashed_password);
                $stmt->bindParam(":user_id", $user_id);

                if($stmt->execute()) {
                    return [
                        'success' => true,
                        'message' => 'Password updated successfully'
                    ];
                }
            } else {
                return [
                    'success' => false,
                    'message' => 'Current password is incorrect'
                ];
            }
        }
        
        return [
            'success' => false,
            'message' => 'User not found'
        ];
    }

    /**
     * Get all users (admin function)
     * @return array
     */
    public function getAllUsers() {
        $query = "SELECT id, full_name, email, phone_number, is_logged_in, created_at, last_login
                FROM " . $this->table_name . "
                ORDER BY created_at DESC";

        $stmt = $this->conn->prepare($query);
        $stmt->execute();

        return $stmt->fetchAll(PDO::FETCH_ASSOC);
    }

    /**
     * Delete user (admin function)
     * @param int $user_id
     * @return bool
     */
    public function deleteUser($user_id) {
        $query = "DELETE FROM " . $this->table_name . " WHERE id = :user_id";
        $stmt = $this->conn->prepare($query);
        $stmt->bindParam(":user_id", $user_id);
        
        return $stmt->execute();
    }
}
?> 