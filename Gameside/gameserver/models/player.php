<?php
// gameserver/models/Player.php

class Player {
    private $conn;

    public function __construct($db) {
        $this->conn = $db;
    }

    // Fungsi untuk mengambil data profil Operative
    public function getProfile($username) {
        $sql = "SELECT * FROM users WHERE username = ?";
        $stmt = $this->conn->prepare($sql);
        $stmt->bind_param("s", $username);
        $stmt->execute();
        return $stmt->get_result()->fetch_assoc();
    }

    // Fungsi untuk update stats Adaptive
    public function updateStats($username, $score, $level, $streak, $fails) {
        $sql = "UPDATE users SET 
                high_score = ?, 
                current_level = ?, 
                streak_win = ?, 
                fail_count = ? 
                WHERE username = ?";
        $stmt = $this->conn->prepare($sql);
        $stmt->bind_param("iiiis", $score, $level, $streak, $fails, $username);
        return $stmt->execute();
    }
}