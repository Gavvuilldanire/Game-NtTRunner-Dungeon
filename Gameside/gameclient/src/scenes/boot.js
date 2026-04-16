import Phaser from 'phaser';

export class Boot extends Phaser.Scene {
    constructor() {
        super('Boot');
    }

    preload() {
        let width = this.cameras.main.width;
        let height = this.cameras.main.height;
        
        // Loading text dengan style modern
        let loadingText = this.add.text(width / 2, height / 2 - 50, 'INITIALIZING SYSTEM...', {
            font: '24px VT323',
            fill: '#80cbc4'
        }).setOrigin(0.5);

        let progressBar = this.add.graphics();
        let progressBox = this.add.graphics();
        progressBox.fillStyle(0x263238, 0.8);
        progressBox.fillRect(width / 2 - 160, height / 2, 320, 50);

        this.load.on('progress', (value) => {
            progressBar.clear();
            progressBar.fillStyle(0x4db6ac, 1);
            progressBar.fillRect(width / 2 - 150, height / 2 + 10, 300 * value, 30);
        });

        this.createPlaceholderTextures();
    }

    create() {
        this.scene.start('Dungeon');
    }

    createPlaceholderTextures() {
        // Player: Mint Teal Square
        this.make.graphics({add:false}).fillStyle(0x80cbc4).fillRect(0,0,32,32).generateTexture('player',32,32);

        // Enemy (Virus): Coral/Orange Circle
        this.make.graphics({add:false}).fillStyle(0xff7043).fillCircle(16,16,16).generateTexture('enemy',32,32);

        // Terminal: Dark Slate Column with Mint Border
        let t = this.make.graphics({add:false});
        t.fillStyle(0x37474f).fillRect(0,0,50,80);
        t.lineStyle(2, 0x80cbc4).strokeRect(0,0,50,80);
        t.generateTexture('terminal',50,80);
    }
}