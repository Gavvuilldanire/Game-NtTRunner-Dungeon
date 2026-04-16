⚡ NETRUNNER DUNGEON
Lomba Kompetensi Siswa Nasional / LKSN
Developer: Giba Gantar Gavrila Rumahorbo | SMK Negeri 3 Medan
Status: Development Phase (Fullstack Migration)

Environment: React + Phaser + XAMPP (MySQL/PHP)

---

💾 APA ITU NETRUNNER DUNGEON?
Netrunner Dungeon adalah sebuah Cyber-Logic Rogue-lite game. Kamu berperan sebagai seorang Operative (Netrunner) yang mencoba melakukan infiltrasi ke dalam sistem keamanan tingkat tinggi. Game ini menggabungkan ketangkasan menghindari sentinel virus dengan kemampuan logika matematika untuk memecahkan Firewall Security Patterns.

---

🛠️ CARA PEMASANGAN (INSTALLATION)
1. Prasyarat (Prerequisites)
Pastikan perangkat kamu sudah terinstall:

Node.js (Rekomendasi versi LTS)

XAMPP (Apache & MySQL aktif)

Web Browser (Chrome/Edge terbaru)

2. Setup Database (MySQL)
Buka XAMPP Control Panel dan start Apache serta MySQL.

Buka http://localhost/phpmyadmin.

Buat database baru dengan nama db_netrunner.

Import file .sql (jika tersedia) atau jalankan skema tabel yang ada pada dokumentasi backend.

3. Persiapan Folder & Dependencies
Pastikan folder proyek berada di dalam directory htdocs XAMPP, contoh: C:\xampp\htdocs\Gameside.

Buka Terminal/CMD di folder root Gameside/gameclient.

Jalankan perintah untuk menginstall semua library:
npm install

4. Menjalankan Aplikasi
Di terminal folder gameclient, jalankan:
npm run dev / npm start

Buka browser dan akses URL yang muncul (default: http://localhost:5173).

---

🎮 PANDUAN BERMAIN (HOW TO PLAY)
1. Sistem Autentikasi
Member Mode: Daftar dan login untuk menyimpan progress. Skor tertinggi (High Score), Level, dan Waktu Terbaik akan tercatat secara permanen di database dan muncul di Leaderboard.

Guest Mode: Gunakan akses cepat dengan prefix GS-. Data hanya bersifat sementara di sesi browser saat ini dan tidak akan masuk ke papan peringkat global.

2. Kontrol & Navigasi
Pergerakan: Gunakan tombol Arrow Keys atau WASD untuk menggerakkan karakter Operative.

Sentinel Virus: Hindari menyentuh objek patroli berwarna merah. Kontak dengan virus akan memicu SYSTEM_REBOOT (Game Over).

Firewall Breach: Dekati terminal untuk memicu puzzle. Masukkan jawaban logika matematika yang tepat untuk melanjutkan infiltrasi.

3. Mekanisme Adaptive Difficulty (Adaptive Leveling)
Game ini menggunakan algoritma dinamis untuk menyesuaikan tingkat kesulitan berdasarkan performa pemain:

Win Streak: Selesaikan 3 Puzzle berturut-turut tanpa salah untuk naik ke Level berikutnya.

Leveling Impact: Semakin tinggi level, pola matematika akan semakin kompleks dan pergerakan sentinel virus di dungeon akan semakin cepat.

No Level Down: Jika gagal, level tidak akan turun, namun Win Streak akan di-reset ke 0, memaksa pemain untuk membangun kembali konsistensi untuk naik level.

--- 

🏗️ STRUKTUR PROYEK (PROJECT STRUCTURE)

Gameside/
├── gameclient/             <-- (Folder React/Phaser)
│   ├── node_modules/
│   ├── src/
│   │   ├── scenes/         <-- (Logic game Phaser)
│   │   ├── utils/          <-- api.js, patterns.js
│   │   ├── styling/        <-- style.css
│   │   ├── app.jsx
│   │   ├── auth.jsx        <-- (Baru)
│   │   └── phasergame.jsx
│   ├── index.html
│   ├── package.json
│   └── vite.config.js
├── gameserver/
│   ├── config/             <-- db.php (Koneksi Database)
│   ├── controllers/        <-- auth.php, game.php, leaderboard.php
│   ├── models/             <-- player.php (Opsional)
│   └── api.php             <-- (Pintu masuk utama API)
├── launcher.js             <-- (Untuk run client & server sekaligus)
├── package.json            <-- (Package root)
└── Information.md          <-- (Dokumen panduan)

---

🛡️ PROTOKOL KEAMANAN
Bcrypt Hashing: Password member tidak disimpan dalam teks biasa, melainkan dienkripsi dengan standar industri.

SQL Injection Prevention: Menggunakan Prepared Statements pada seluruh komunikasi database di sisi PHP.

CORS Policy: Memastikan pertukaran data hanya terjadi antara Client dan Server yang sah.

GS-Prefixing: Sistem otomatis membedakan identitas tamu untuk menjaga integritas database Member.

---

© 2026 | Giba Gantar Gavrila Rumahorbo - SMK Negeri 3 Medan