const { execSync, spawn } = require('child_process');
const path = require('path');
const fs = require('fs');

const rootDir = __dirname;
const clientDir = path.join(rootDir, 'gameclient');

console.log("⚡ NETRUNNER SYSTEM INITIALIZING...");

/**
 * 1. FUNGSI OTOMATISASI INSTALLER
 * Memastikan node_modules ada sebelum menjalankan engine
 */
const ensureDependencies = (targetDir, label) => {
    const hasModules = fs.existsSync(path.join(targetDir, 'node_modules'));
    const hasPackageJson = fs.existsSync(path.join(targetDir, 'package.json'));

    if (!hasPackageJson) {
        console.error(`❌ [${label}] Error: package.json tidak ditemukan di ${targetDir}`);
        return;
    }

    if (!hasModules) {
        console.log(`📦 [${label}] Node modules missing. Installing...`);
        try {
            // Menggunakan shell:true agar perintah npm jalan di Windows/Linux/Mac
            execSync('npm install', { 
                cwd: targetDir, 
                stdio: 'inherit',
                shell: true 
            });
            console.log(`✅ [${label}] Installation complete.`);
        } catch (err) {
            console.error(`❌ [${label}] Installation failed!`);
            process.exit(1);
        }
    } else {
        console.log(`✅ [${label}] Dependencies detected.`);
    }
};

// Eksekusi pembersihan & pengecekan
ensureDependencies(rootDir, "ROOT");
ensureDependencies(clientDir, "GAMECLIENT");

console.log("\n🚀 STARTING GAME ENGINE...");

/**
 * 2. JALANKAN VITE (FRONTEND)
 * Menghubungkan terminal ke folder gameclient
 */
const viteProcess = spawn('npm', ['run', 'dev'], {
    cwd: clientDir,
    stdio: 'inherit',
    shell: true // PERBAIKAN: Mencegah Error EINVAL di Windows
});

// Penanganan jika spawn gagal
viteProcess.on('error', (err) => {
    console.error(`❌ Gagal menjalankan Engine: ${err.message}`);
});

viteProcess.on('close', (code) => {
    if (code !== 0 && code !== null) {
        console.log(`📡 Connection closed with error code: ${code}`);
    } else {
        console.log(`📡 System disconnected gracefully.`);
    }
});

/**
 * 3. HANDLING EXIT
 * Memastikan proses berhenti total saat terminal ditutup
 */
process.on('SIGINT', () => {
    viteProcess.kill();
    process.exit();
});