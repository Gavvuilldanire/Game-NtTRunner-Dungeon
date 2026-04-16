<?php
// gameserver/controllers/auth.php

$username = htmlspecialchars(strip_tags(trim($input['username'] ?? '')));
$password = $input['password'] ?? null;
$role = $input['role'] ?? 'guest';

// 1. Cek User di tabel utama (Kredensial)
$checkUser = $conn->prepare("SELECT * FROM users WHERE username = ?");
$checkUser->bind_param("s", $username);
$checkUser->execute();
$player = $checkUser->get_result()->fetch_assoc();

if ($role === 'guest') {
    // PROTEKSI: Guest dilarang pakai nama Member terdaftar
    if ($player && $player['role'] === 'member') {
        echo json_encode(["status" => "error", "msg" => "ID SUDAH TERDAFTAR SEBAGAI MEMBER!"]);
        exit;
    }
    
    // Guest: Langsung sukses tanpa sentuh Database
    echo json_encode([
        "status" => "success",
        "data" => [
            "username" => $username . " (Guest)", 
            "role" => "guest", 
            "high_score" => 0, 
            "current_level" => 1,
            "best_time" => 0
        ]
    ]);
    exit;
}

// 2. LOGIKA MEMBER
if ($player) {
    // LOGIN: Verifikasi Password
    if (!password_verify($password, $player['password'])) {
        echo json_encode(["status" => "error", "msg" => "INVALID ENCRYPTION KEY!"]);
        exit;
    }
    
    // Tarik data dari tabel terpisah (SCORES)
    $getScore = $conn->query("SELECT high_score, current_level, best_time FROM scores WHERE username = '$username'");
    $scoreData = $getScore->fetch_assoc();
    
    echo json_encode([
        "status" => "success",
        "data" => array_merge($player, $scoreData)
    ]);
} else {
    // SIGNUP: Register Akun Baru
    $hashed = password_hash($password, PASSWORD_DEFAULT);
    
    // Simpan ke tabel identitas
    $conn->query("INSERT INTO users (username, password, role) VALUES ('$username', '$hashed', 'member')");
    
    // Simpan baris baru ke tabel skor (Biar nanti tinggal UPDATE)
    $conn->query("INSERT INTO scores (username) VALUES ('$username')");
    
    echo json_encode([
        "status" => "success", 
        "msg" => "NEW OPERATIVE AUTHORIZED",
        "data" => ["username" => $username, "role" => "member", "high_score" => 0, "current_level" => 1, "best_time" => 0]
    ]);
}