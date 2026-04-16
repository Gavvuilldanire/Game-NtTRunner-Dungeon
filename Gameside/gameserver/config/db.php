<?php
$host = "localhost";
$user = "root";
$pass = "";
$db   = "db_netrunner";

$conn = new mysqli($host, $user, $pass, $db);

if ($conn->connect_error) {
    die(json_encode(["error" => "Koneksi Gagal: " . $conn->connect_error]));
}