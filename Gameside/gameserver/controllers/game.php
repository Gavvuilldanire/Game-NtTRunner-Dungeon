<?php
// gameserver/controllers/game.php

$username = $input['username'];
$isCorrect = $input['isCorrect'];
$timeSpent = isset($input['timeSpent']) ? (int)$input['timeSpent'] : 0;

// 1. Validasi: Guest dilarang simpan skor ke DB
$checkRole = $conn->query("SELECT role FROM users WHERE username = '$username'");
$userData = $checkRole->fetch_assoc();

if (!$userData || $userData['role'] === 'guest') {
    echo json_encode(["status" => "success", "msg" => "GUEST_BYPASS: DATA NOT SAVED"]);
    exit;
}

// 2. Ambil data dari tabel SCORES
$sql = "SELECT * FROM scores WHERE username = '$username'";
$result = $conn->query($sql);
$player = $result->fetch_assoc();

$score = $player['high_score'];
$level = $player['current_level'];
$streak = $player['streak_win'];
$fails = $player['fail_count'];
$bestTime = (int)$player['best_time'];

// --- LOGIC ADAPTIVE (MODUL B) ---
if ($isCorrect) {
    $score += 10;
    $streak += 1;
    $fails = 0;

    // SYARAT NAIK LEVEL
    if ($streak >= 3) {
        $level += 1;
        $streak = 0;
    }

    if ($bestTime == 0 || $timeSpent < $bestTime) {
        $bestTime = $timeSpent;
    }
} else {
    $score = max(0, $score - 5);
    $streak = 0;
    $fails += 1;

    if ($fails >= 2 && $level > 1) {
        $level -= 1;
        $fails = 0;
    }
}

// 3. Update ke tabel SCORES
$update = "UPDATE scores SET 
    high_score = $score, 
    current_level = $level, 
    streak_win = $streak, 
    fail_count = $fails,
    best_time = $bestTime
    WHERE username = '$username'";

if ($conn->query($update)) {
    // 4. Catat ke tabel LOGS (Integritas Data)
    $action = $isCorrect ? "BREACH_SUCCESS" : "SYSTEM_REBOOT";
    $conn->query("INSERT INTO game_logs (username, action, score_change) VALUES ('$username', '$action', " . ($isCorrect ? 10 : -5) . ")");

    echo json_encode([
        "status" => "success",
        "newScore" => $score,
        "newLevel" => $level,
        "bestTime" => $bestTime
    ]);
}