import { generateDynamicPuzzle } from './patterns.js'; 

const API_URL = "http://localhost/Gameside/gameserver/api.php";

// --- GAME LOGIC ---
export const fetchPuzzle = async (level) => {
    return generateDynamicPuzzle(level);
};

export const verifyAnswerAPI = async (userVal, correctVal) => {
    return parseInt(userVal) === correctVal;
};

// --- AUTH LOGIC ---
export const loginOperative = async (username, password = null, role = 'guest', email = null) => {
    try {
        const response = await fetch(`${API_URL}?action=login`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ username, password, role, email })
        });
        const result = await response.json();
        
        if (result.status === 'success') {
            // Simpan data ke laci lokal agar Dashboard langsung sinkron
            localStorage.setItem('netrunner_player', result.data.username);
            localStorage.setItem('netrunner_role', result.data.role);
            localStorage.setItem('netrunner_level', result.data.current_level || 1);
            localStorage.setItem('netrunner_highscore', result.data.high_score || 0);
            localStorage.setItem('netrunner_best_time', result.data.best_time || 0);
        }
        return result;
    } catch (error) {
        console.error("Auth Error:", error);
        return { status: 'error', msg: 'SERVER_OFFLINE' };
    }
};

// --- SYNC SCORE & PROGRESS ---
export const saveScoreAPI = async (isCorrect) => {
    const username = localStorage.getItem('netrunner_player');
    const currentTime = parseInt(localStorage.getItem('netrunner_current_timer')) || 0;
    
    if (!username) return;

    try {
        const response = await fetch(`${API_URL}?action=sync_game`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ 
                username, 
                isCorrect, 
                timeSpent: currentTime 
            })
        });
        const result = await response.json();

        if (result.status === 'success') {
            // Update laci lokal dengan data terbaru dari server
            localStorage.setItem('netrunner_highscore', result.newScore);
            localStorage.setItem('netrunner_level', result.newLevel);
            localStorage.setItem('netrunner_best_time', result.bestTime);
        }
        
        return result;
    } catch (error) {
        console.warn("[SYNC ERROR] Offline mode. Progress not saved.");
    }
};

// --- PROFILE & DATA ---
export const getPlayerFromDB = async (username) => {
    try {
        const response = await fetch(`${API_URL}?action=get_profile&username=${username}`);
        return await response.json();
    } catch (err) {
        return null;
    }
};

// --- LEADERBOARD (TAMBAHAN UNTUK FIX ERROR) ---
export const getLeaderboard = async () => {
    try {
        const response = await fetch(`${API_URL}?action=leaderboard`);
        const result = await response.json();
        
        if (result.status === 'success') {
            return result.leaderboard || [];
        }
        return [];
    } catch (error) {
        console.error("Leaderboard Offline");
        return [];
    }
};