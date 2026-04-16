<?php
// gameserver/controllers/leaderboard.php

// Ambil Top 5 Member (Guest otomatis terfilter karena tidak punya data di tabel scores)
$sql = "SELECT scores.username, scores.high_score, scores.current_level, scores.best_time 
        FROM scores 
        INNER JOIN users ON scores.username = users.username 
        WHERE users.role = 'member' 
        ORDER BY scores.high_score DESC, scores.best_time ASC 
        LIMIT 5";

$result = $conn->query($sql);
$rankings = [];

if ($result->num_rows > 0) {
    while($row = $result->fetch_assoc()) {
        $rankings[] = $row;
    }
}

echo json_encode([
    "status" => "success",
    "leaderboard" => $rankings
]);