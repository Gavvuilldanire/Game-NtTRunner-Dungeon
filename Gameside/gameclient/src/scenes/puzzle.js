import Phaser from 'phaser';
import { fetchPuzzle, verifyAnswerAPI, saveScoreAPI } from '../utils/api.js';

export class Puzzle extends Phaser.Scene {
    constructor() {
        super('Puzzle');
        this.attempts = 0;
        this.hintsLeft = 3; 
        this.puzzleData = null;
    }

    async create() {
        this.attempts = 0;
        this.hintsLeft = 3;
        const currentLevel = parseInt(localStorage.getItem('netrunner_level')) || 1;

        // 1. UI OVERLAY (INDUSTRIAL CYBERPUNK)
        // Background redup untuk fokus pada terminal
        this.add.rectangle(400, 300, 800, 600, 0x000000, 0.85); 
        
        this.boxGraphics = this.add.graphics();
        this.boxGraphics.fillStyle(0x0d0d0d, 1);
        this.boxGraphics.lineStyle(2, 0x00ff41, 1); // Neon Green Border
        this.boxGraphics.fillRoundedRect(150, 80, 500, 440, 5);
        this.boxGraphics.strokeRoundedRect(150, 80, 500, 440, 5);

        this.titleText = this.add.text(400, 120, "FIREWALL BREACH", {
            font: '32px VT323', fill: '#00ff41'
        }).setOrigin(0.5);

        this.attemptText = this.add.text(400, 160, `THREAT LEVEL: ${this.attempts}/3`, {
            font: '20px VT323', fill: '#ff4d4d'
        }).setOrigin(0.5);

        const loadingMsg = this.add.text(400, 260, "DECRYPTING NODE...", {
            font: '24px VT323', fill: '#ffffff'
        }).setOrigin(0.5);

        // 2. LOAD DATA FROM API (MODUL B)
        try {
            this.puzzleData = await fetchPuzzle(currentLevel);
            loadingMsg.destroy(); 

            this.questionText = this.add.text(400, 260, this.puzzleData.display, {
                font: '48px VT323', fill: '#ffffff'
            }).setOrigin(0.5);

            this.hintStatus = this.add.text(400, 440, `DECRYPTORS: ${this.hintsLeft}/3 (Press 'H')`, {
                font: '20px VT323', fill: '#ffcc80'
            }).setOrigin(0.5);

            this.clueDisplay = this.add.text(400, 480, "", {
                font: '18px VT323', fill: '#00ff41', align: 'center', wordWrap: { width: 450 }
            }).setOrigin(0.5);

            this.createDOMInput();
        } catch (error) {
            loadingMsg.setText("ERROR: CONNECTION LOST");
            console.error("Failed to load puzzle:", error);
        }
        
        // Setup Keyboard Listeners
        this.input.keyboard.off('keydown-H');
        this.input.keyboard.on('keydown-H', () => this.useHint());
    }

    useHint() {
        if (this.hintsLeft > 0 && this.puzzleData) {
            this.hintsLeft--;
            this.hintStatus.setText(`DECRYPTORS: ${this.hintsLeft}/3 (Press 'H')`);
            this.clueDisplay.setText(`[SYSTEM HINT]: ${this.puzzleData.hint}`);
            this.cameras.main.flash(200, 0, 255, 65); 
        }
    }

    createDOMInput() {
        // Hapus input lama jika ada
        const oldInput = document.getElementById('puzzle-input');
        if(oldInput) oldInput.remove();

        this.htmlInput = document.createElement('input');
        this.htmlInput.id = 'puzzle-input';
        this.htmlInput.type = 'number';
        this.htmlInput.placeholder = 'ENTER CODE';
        this.htmlInput.style.cssText = `
            position: absolute; top: 65%; left: 50%;
            transform: translate(-50%, -50%);
            padding: 10px; font-size: 28px;
            background: #000; color: #00ff41;
            border: 2px solid #00ff41; outline: none;
            font-family: 'VT323', monospace; text-align: center;
            box-shadow: 0 0 15px #00ff41;
        `;
        
        const gameContainer = document.getElementById('game-container');
        if (gameContainer) {
            gameContainer.appendChild(this.htmlInput);
            this.htmlInput.focus();

            this.enterListener = (e) => {
                if (e.key === 'Enter' && this.htmlInput.value !== '') {
                    this.validateAnswer(this.htmlInput.value);
                }
            };
            this.htmlInput.addEventListener('keydown', this.enterListener);
        }
    }

    async validateAnswer(value) {
        if (!this.htmlInput) return;
        this.htmlInput.disabled = true;
        
        // Cek jawaban secara lokal
        const isCorrect = await verifyAnswerAPI(value, this.puzzleData.answer);

        // 3. SINKRONISASI KE SERVER-SIDE (ADAPTIVE DIFFICULTY)
        const syncResult = await saveScoreAPI(isCorrect);

        if (isCorrect) {
            // JAWABAN BENAR: Update progress dari data server
            if (syncResult && syncResult.status === 'success') {
                localStorage.setItem('netrunner_level', syncResult.newLevel);
                localStorage.setItem('netrunner_highscore', syncResult.newScore);
                localStorage.setItem('netrunner_best_time', syncResult.bestTime);
            } else {
                // Fallback jika API bermasalah
                let lvl = parseInt(localStorage.getItem('netrunner_level')) || 1;
                localStorage.setItem('netrunner_level', lvl + 1);
            }
            
            this.showResultModal("ACCESS GRANTED", "PROCEED TO NEXT NODE", false);
        } else {
            // JAWABAN SALAH
            this.attempts++;
            this.attemptText.setText(`THREAT LEVEL: ${this.attempts}/3`);
            this.cameras.main.shake(200, 0.01);
            
            if (this.attempts >= 3) {
                // Gagal Total: Reset level ke 1
                localStorage.setItem('netrunner_level', 1);
                this.showResultModal("SYSTEM LOCKDOWN", "CONNECTION TERMINATED", true);
            } else {
                this.htmlInput.disabled = false;
                this.htmlInput.value = '';
                this.htmlInput.focus();
                this.showFeedback("-5 PTS | SECURITY ALERT", "#ff4d4d");
            }
        }
    }

    showFeedback(text, color) {
        const fb = this.add.text(400, 350, text, { font: '24px VT323', fill: color }).setOrigin(0.5);
        this.tweens.add({
            targets: fb,
            y: 300, alpha: 0, duration: 1000,
            onComplete: () => fb.destroy()
        });
    }

    showResultModal(title, sub, isGameOver) {
        // Hapus input DOM saat modal muncul agar tidak menutupi teks
        if (this.htmlInput) {
            this.htmlInput.remove();
            this.htmlInput = null;
        }

        const modalBg = this.add.rectangle(400, 300, 800, 600, 0x000000, 0.95).setDepth(100);
        
        const mainTitle = this.add.text(400, 260, title, {
            font: '52px VT323', fill: isGameOver ? '#ff4d4d' : '#00ff41'
        }).setOrigin(0.5).setDepth(101);

        const resSub = this.add.text(400, 320, `> ${sub}`, {
            font: '24px VT323', fill: '#ffffff'
        }).setOrigin(0.5).setDepth(101);

        modalBg.setInteractive();
        modalBg.on('pointerdown', () => this.cleanupAndExit(isGameOver));

        this.tweens.add({
            targets: resSub,
            alpha: 0.3, duration: 500, yoyo: true, repeat: -1
        });
    }

    cleanupAndExit(isGameOver) {
        if (this.htmlInput) this.htmlInput.remove();
        this.input.keyboard.off('keydown-H');
        this.scene.stop();
        
        if (isGameOver) {
            window.location.reload(); 
        } else {
            // Balik ke Dungeon dan lanjut jalan
            this.scene.resume('Dungeon');
        }
    }
}