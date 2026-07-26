// main.js - Simulasi Login Interaktif di Terminal
const readline = require("readline");
const { gateAND, gateNOT } = require("./gates"); // Menggunakan fungsi gerbang logika kita

// Menyiapkan interface untuk membaca input dari keyboard/terminal
const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

// Data Akun Terdaftar di Database (Mocking Database)
const databaseUser = "pakbudi";
const databasePass = "kopi123";
let akunTerkunci = 0; // 0 = Aktif (Aman), 1 = Terblokir

console.log("==================================================");
console.log("     SISTEM LOGIN INTERAKTIF (NODE.JS)            ");
console.log("==================================================\n");

// 1. Tanya Username
rl.question("Masukkan Username: ", (inputUser) => {
  // 2. Tanya Password
  rl.question("Masukkan Password: ", (inputPass) => {
    console.log("\n--------------------------------------------------");
    console.log("  MEMPROSES LOGIKA LOGIN...                       ");
    console.log("--------------------------------------------------");

    // Evaluation Boolean
    // 1 (true) jika input cocok dengan database, 0 (false) jika beda
    const isUserValid = inputUser === databaseUser;
    const isPassValid = inputPass === databasePass;

    // Mengecek status tidak terkunci menggunakan gerbang NOT
    // Jika akunTerkunci = 0 (false), NOT(0) menjadi 1 (true)
    const isNotLocked = gateNOT(akunTerkunci);

    // Logika Utama: (User Valid AND Pass Valid) AND Not Locked
    const loginCredentialValid = gateAND(isUserValid, isPassValid);
    const statusLogin = gateAND(loginCredentialValid, isNotLocked);

    // Penjelasan Output Detail
    console.log(
      `- Username Input  : "${inputUser}" -> ${isUserValid ? "1 (Cocok)" : "0 (Salah)"}`,
    );
    console.log(
      `- Password Input  : "${inputPass}" -> ${isPassValid ? "1 (Cocok)" : "0 (Salah)"}`,
    );
    console.log(
      `- Status Terkunci : ${akunTerkunci} (0 = Aman, 1 = Terblokir)`,
    );
    console.log(
      `- Evaluasi NOT    : gateNOT(${akunTerkunci}) = ${Number(isNotLocked)} (Akun BISA diakses)`,
    );
    console.log(`- Logika Kombinasi: AND(User, Pass, NOT_Locked)`);
    console.log("--------------------------------------------------");

    // Output Akhir
    if (statusLogin) {
      console.log(
        `> HASIL LOGIN    : 1 (BERHASIL MASUK! Selamat Datang, ${inputUser}!)\n`,
      );
    } else {
      console.log(
        `> HASIL LOGIN    : 0 (GAGAL MASUK! Username/Password Salah atau Akun Terblokir)\n`,
      );
    }

    console.log("==================================================");

    // Tutup interface terminal setelah selesai
    rl.close();
  });
});
