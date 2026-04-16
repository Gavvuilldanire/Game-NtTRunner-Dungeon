import React, { useEffect } from 'react';
import Phaser from 'phaser';

// IMPORT SCENES - Pastikan nama file di folder src/scenes sama persis
import { Boot } from './scenes/boot';
import { Dungeon } from './scenes/dungeon';
import { Puzzle } from './scenes/puzzle';

const PhaserGame = () => {
    useEffect(() => {
        // KONFIGURASI PHASER
        const config = {
            type: Phaser.AUTO,
            width: 800,
            height: 600,
            parent: 'game-container', // Harus sama dengan ID div di bawah
            backgroundColor: '#050505',
            physics: {
                default: 'arcade',
                arcade: {
                    gravity: { y: 0 },
                    debug: false // Set ke true kalau mau lihat kotak tabrakan (hitbox)
                }
            },
            // Urutan scene sangat penting: Boot dulu baru yang lain
            scene: [Boot, Dungeon, Puzzle]
        };

        // Inisialisasi Game
        const game = new Phaser.Game(config);

        // CLEANUP: Menghapus instance game saat pindah ke menu
        // Agar tidak terjadi memory leak atau canvas ganda
        return () => {
            game.destroy(true);
        };
    }, []);

    return (
        <div 
            id="game-container" 
            style={{ 
                border: '2px solid #00ff00', 
                boxShadow: '0 0 20px rgba(0, 255, 0, 0.2)' 
            }} 
        />
    );
};

export default PhaserGame;