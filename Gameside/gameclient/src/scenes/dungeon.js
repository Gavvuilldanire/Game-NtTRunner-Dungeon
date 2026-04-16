import Phaser from 'phaser';

export class Dungeon extends Phaser.Scene {
    constructor() {
        super('Dungeon');
    }

    create() {
        const level = parseInt(localStorage.getItem('netrunner_level')) || 1;
        const baseSpeed = 100 + (level * 25); 
        const enemyCount = Math.min(level + 2, 10);

        // 1. Background Modern Cozy Dark
        this.cameras.main.setBackgroundColor('#1d262b'); 
        
        // Grid Pixelated
        const graphics = this.add.graphics();
        graphics.lineStyle(1, 0x263238, 1);
        for (let i = 0; i < 800; i += 40) {
            graphics.lineBetween(i, 0, i, 600);
            graphics.lineBetween(0, i, 800, i);
        }

        this.add.text(400, 20, `AREA: LEVEL ${level}`, {
            font: '18px VT323', fill: '#80cbc4'
        }).setOrigin(0.5).setAlpha(0.6);

        this.startTime = this.time.now;
        this.timerText = this.add.text(20, 20, 'TIME: 00:00', {
            font: '20px VT323', fill: '#ffcc80',
            backgroundColor: '#263238', padding: { x: 8, y: 4 }
        }).setDepth(10);

        this.player = this.physics.add.sprite(100, 300, 'player');
        this.player.setCollideWorldBounds(true);
        this.cursors = this.input.keyboard.createCursorKeys();

        this.terminal = this.physics.add.staticSprite(750, 300, 'terminal');

        // 2. Enemies Setup (Variasi Kotak & Lingkaran)
        this.enemies = this.physics.add.group();
        for (let i = 0; i < enemyCount; i++) {
            let x = Phaser.Math.Between(250, 650);
            let y = Phaser.Math.Between(50, 550);
            
            // Variasi bentuk: ganjil bola coral, genap kotak teal redup
            let texture = (i % 2 === 0) ? 'enemy' : 'player';
            let enemy = this.enemies.create(x, y, texture);
            
            if (texture === 'player') enemy.setTint(0x4db6ac); // Kotak Teal
            
            enemy.setBounce(1).setCollideWorldBounds(true);
            
            // AI Movement: Level 5 ke atas mulai miring/diagonal
            if (level > 4) {
                enemy.setVelocity(baseSpeed, baseSpeed * (i % 2 === 0 ? 1 : -1));
            } else {
                if (Math.random() > 0.5) enemy.setVelocityY(baseSpeed);
                else enemy.setVelocityX(baseSpeed);
            }
        }

        this.physics.add.overlap(this.player, this.enemies, () => {
            this.cameras.main.shake(100, 0.02);
            this.player.setPosition(100, 300); 
        });

        this.physics.add.overlap(this.player, this.terminal, () => {
            this.scene.pause();
            this.scene.launch('Puzzle'); 
        });

        this.events.off('resume');
        this.events.on('resume', () => { this.scene.restart(); });
    }

    update() {
        let elapsed = Math.floor((this.time.now - this.startTime) / 1000);
        let mins = Math.floor(elapsed / 60).toString().padStart(2, '0');
        let secs = (elapsed % 60).toString().padStart(2, '0');
        this.timerText.setText(`TIME: ${mins}:${secs}`);

        this.player.setVelocity(0);
        const speed = 280;

        if (this.cursors.left.isDown) this.player.setVelocityX(-speed);
        else if (this.cursors.right.isDown) this.player.setVelocityX(speed);
        if (this.cursors.up.isDown) this.player.setVelocityY(-speed);
        else if (this.cursors.down.isDown) this.player.setVelocityY(speed);
    }
}