/**
 * Generator Pola Angka Dinamis
 * Level 1-3: Aritmatika sederhana (tambah/kurang)
 * Level 4-6: Geometri (perkalian)
 * Level 7+: Pola bertingkat / angka lebih besar
 */
export const generateDynamicPuzzle = (level) => {
    // Kesulitan naik setiap 3 level (Level 1-3 = Stage 1, dst)
    const stage = Math.floor((level - 1) / 3) + 1;
    
    // Angka awal acak (makin tinggi level, angka awal bisa makin besar)
    const start = Math.floor(Math.random() * (stage * 5)) + 1;
    
    // Variabel untuk menyimpan data soal
    let sequence = [];
    let answer = 0;
    let hint = "";

    if (stage === 1) {
        // --- STAGE 1 (Level 1-3): Pola Penjumlahan Sederhana ---
        const diff = Math.floor(Math.random() * 4) + 2; // Selisih 2 sampai 5
        sequence = [start, start + diff, start + (diff * 2)];
        answer = start + (diff * 3);
        hint = `Setiap angka berikutnya bertambah ${diff}.`;
    } 
    else if (stage === 2) {
        // --- STAGE 2 (Level 4-6): Pola Perkalian (Geometri) ---
        const ratio = 2; // Fokus perkalian 2 agar tidak terlalu sulit dihitung cepat
        sequence = [start, start * ratio, start * ratio * ratio];
        answer = start * Math.pow(ratio, 3);
        hint = `Sistem terdeteksi menggunakan kelipatan (dikali ${ratio}).`;
    } 
    else {
        // --- STAGE 3+ (Level 7+): Pola Selisih Besar / Dinamis ---
        const diff = stage + 5; 
        sequence = [start, start + diff, start + (diff * 2), start + (diff * 3)];
        answer = start + (diff * 4);
        hint = `Dekripsi: Selisih antar angka adalah konstan ${diff}.`;
    }

    // Mengembalikan objek yang dibutuhkan oleh Puzzle.js
    return {
        display: `${sequence.join(', ')}, ...?`,
        answer: answer,
        hint: hint
    };
};