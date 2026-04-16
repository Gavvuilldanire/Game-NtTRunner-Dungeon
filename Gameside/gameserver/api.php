<?php
// 1. HEADER SECURITY & CORS
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Methods: POST, GET, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type, Authorization, X-Requested-With");
header("Content-Type: application/json; charset=UTF-8");

// 2. HANDLE PREFLIGHT REQUESTS
if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit;
}

// 3. START SESSION & DATABASE CONNECTION
session_start();

$host = "localhost";
$user = "root";
$pass = "";
$db   = "db_netrunner";

$conn = new mysqli($host, $user, $pass, $db);

if ($conn->connect_error) {
    echo json_encode(["status" => "error", "msg" => "Database Connection Failed"]);
    exit;
}

// 4. AMBIL INPUT DATA
$input = json_decode(file_get_contents('php://input'), true);
$action = $_GET['action'] ?? '';

// 5. ROUTING SYSTEM
switch($action) {
    case 'sync_game':
        if (file_exists('controllers/game.php')) {
            include 'controllers/game.php';
        } else {
            echo json_encode(["status" => "error", "msg" => "Controller game.php not found"]);
        }
        break;

    case 'login':
        if (file_exists('controllers/auth.php')) {
            include 'controllers/auth.php';
        } else {
            echo json_encode(["status" => "error", "msg" => "Controller auth.php not found"]);
        }
        break;

    case 'leaderboard':
        if (file_exists('controllers/leaderboard.php')) {
            include 'controllers/leaderboard.php';
        } else {
            echo json_encode(["status" => "error", "msg" => "Leaderboard controller missing"]);
        }
        break;

    case 'get_profile':
        $username = $_GET['username'] ?? '';
        // UPDATE: Ambil data dengan JOIN karena data terpisah di tabel users dan scores
        $sql = "SELECT u.username, u.role, s.current_level, s.high_score, s.best_time 
                FROM users u
                LEFT JOIN scores s ON u.username = s.username 
                WHERE u.username = '$username'";
        
        $res = $conn->query($sql);
        if ($res && $res->num_rows > 0) {
            echo json_encode(["status" => "success", "data" => $res->fetch_assoc()]);
        } else {
            echo json_encode(["status" => "error", "msg" => "User not found"]);
        }
        break;

    default:
        echo json_encode([
            "status" => "online", 
            "msg" => "Netrunner API Ready",
            "db_status" => "connected"
        ]);
        break;
}

$conn->close();