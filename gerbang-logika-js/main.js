// main.js
const {
  gateAND,
  gateOR,
  gateNOT,
  gateNAND,
  gateNOR,
  gateXOR,
  gateXNOR,
} = require("./gates");

console.log("==================================================");
console.log("   STORY MODE: SATU MALAM DI RUMAH PAK BUDI       ");
console.log("==================================================\n");

console.log("Jam menunjukkan pukul 21:00 WIB.");
console.log(
  "Pak Budi baru selesai ngoding dan mengaktifkan sistem rumah pintar...\n",
);

// ----------------------------------------------------
// BAB 1: Teras Rumah (Gerbang AND)
// ----------------------------------------------------
console.log("--- [BAB 1: KONTROL TERAS (AND)] ---");
// Penjelasan Nilai:
// isMalam    -> 1 (true)  = Kondisi sudah malam | 0 (false) = Masih siang
// adaGerakan -> 0 (false) = Tidak ada gerakan   | 1 (true)  = Ada orang/maling lewat
const isMalam = 1; // Artinya: Hari SUDAH MALAM
const adaGerakan = 0; // Artinya: TIDAK ADA GERAKAN di halaman

const lampuTaman = gateAND(isMalam, adaGerakan);

console.log(`- Kondisi Hari    : ${isMalam} (1 = Malam Hari)`);
console.log(`- Sensor Gerakan  : ${adaGerakan} (0 = Sepi, tidak ada gerakan)`);
console.log(
  `- Logika AND      : Lampu HANYA nyala jika Malam (1) DAN Ada Gerakan (1)`,
);
console.log(
  `> Hasil Akhir     : ${lampuTaman ? "1 (LAMPU NYALA)" : "0 (LAMPU MATI - Hemat Listrik)"}\n`,
);

// ----------------------------------------------------
// BAB 2: Tangga Rumah (Gerbang XOR)
// ----------------------------------------------------
console.log("--- [BAB 2: PAK BUDI NAIK TANGGA (XOR)] ---");
// Penjelasan Nilai:
// 1 (true)  = Saklar Diarahkan ke ATAS
// 0 (false) = Saklar Diarahkan ke BAWAH
const saklarBawah = 1; // Pak Budi menekan saklar bawah ke ATAS (1)
const saklarAtas = 0; // Saklar di lantai 2 masih posisi BAWAH (0)

const lampuTangga = gateXOR(saklarBawah, saklarAtas);

console.log(`- Saklar Bawah (Pak Budi) : ${saklarBawah} (1 = Posisi Atas)`);
console.log(`- Saklar Atas (Lantai 2)  : ${saklarAtas} (0 = Posisi Bawah)`);
console.log(`- Logika XOR              : Lampu nyala JIKA posisi saklar BEDA`);
console.log(
  `> Hasil Akhir             : ${lampuTangga ? "1 (LAMPU TANGGA NYALA! Pak Budi bisa naik)" : "0 (LAMPU MATI)"}\n`,
);

// ----------------------------------------------------
// BAB 3: Kamar Tidur & Remot AC (Gerbang XNOR)
// ----------------------------------------------------
console.log("--- [BAB 3: PERDEBATAN REMOT AC (XNOR)] ---");
// Penjelasan Nilai:
// 1 (true)  = Pengen Suhu DINGIN
// 0 (false) = Pengen Suhu HANGAT
const remotBudi = 1; // Pak Budi mau DINGIN (1)
const remotIstri = 1; // Istri juga mau DINGIN (1)

const indikatorAkur = gateXNOR(remotBudi, remotIstri);

console.log(`- Pilihan Pak Budi : ${remotBudi} (1 = Mode Dingin)`);
console.log(`- Pilihan Istri    : ${remotIstri} (1 = Mode Dingin)`);
console.log(
  `- Logika XNOR      : Indikator Akur nyala JIKA pilihan mereka SAMA`,
);
console.log(
  `> Hasil Akhir      : ${indikatorAkur ? "1 (LAMPU AKUR NYALA! Pasangan Harmonis)" : "0 (LAMPU AKUR MATI - Mulai Debat)"}\n`,
);

// ----------------------------------------------------
// BAB 4: Penyiram Taman & Toren Air (Gerbang NOT & NAND)
// ----------------------------------------------------
console.log("--- [BAB 4: TAMAN & TOREN AIR (NOT & NAND)] ---");
// Penjelasan Nilai (NOT):
// 1 (true)  = Sedang Hujan
// 0 (false) = Tidak Hujan
const sedangHujan = 1; // Di luar sedang HUJAN (1)
const penyiramTaman = gateNOT(sedangHujan);

console.log(`- Kondisi Cuaca    : ${sedangHujan} (1 = Sedang Hujan)`);
console.log(
  `- Logika NOT       : Penyiram menyala jika TIDAK HUJAN (kebalikan dari sedangHujan)`,
);
console.log(
  `> Hasil Penyiram   : ${penyiramTaman ? "1 (PENYIRAM NYALA)" : "0 (PENYIRAM MATI - Kan lagi hujan!)"}\n`,
);

// Penjelasan Nilai (NAND):
// listrikPLN  -> 1 = Listrik Nyala | 0 = Listrik Mati
// tangkiPenuh -> 1 = Air Penuh     | 0 = Air Kosong/Belum Penuh
const listrikPLN = 1; // Listrik PLN NYALA (1)
const tangkiPenuh = 1; // Tangki Air SUDAH PENUH (1)

const pompaAir = gateNAND(listrikPLN, tangkiPenuh);

console.log(`- Status PLN       : ${listrikPLN} (1 = PLN Nyala)`);
console.log(`- Status Tangki    : ${tangkiPenuh} (1 = Tangki Penuh)`);
console.log(
  `- Logika NAND      : Pompa MATI (0) HANYA JIKA Listrik Nyala (1) DAN Tangki Penuh (1)`,
);
console.log(
  `> Hasil Pompa      : ${pompaAir ? "1 (POMPA AIR NYALA)" : "0 (POMPA AIR MATI - Tangki sudah penuh)"}\n`,
);

// ----------------------------------------------------
// EPILOG: Keamanan Rumah (Gerbang OR)
// ----------------------------------------------------
console.log("--- [EPILOG: BAHAYA & ALARM (OR)] ---");
// Penjelasan Nilai:
// 1 (true)  = Ada Bahaya (Bocor/Dibobol)
// 0 (false) = Aman Tentram
const gasBocor = 0; // Tidak ada gas bocor (0)
const pintuBobol = 0; // Pintu aman tidak dibobol (0)

const alarmBahaya = gateOR(gasBocor, pintuBobol);

console.log(`- Sensor Gas       : ${gasBocor} (0 = Aman)`);
console.log(`- Sensor Pintu     : ${pintuBobol} (0 = Aman)`);
console.log(
  `- Logika OR        : Alarm bunyi jika Ada Gas Bocor (1) ATAU Pintu Dibobol (1)`,
);
console.log(
  `> Hasil Alarm      : ${alarmBahaya ? "1 (ALARM BUNYI! BAHAYA!)" : "0 (ALARM DIAM - Rumah Aman, Selamat Tidur!)"}`,
);

console.log("\n==================================================");
