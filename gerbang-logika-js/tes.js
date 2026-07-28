// main.js - Simulasi Multi-User (1 Terkunci, 1 Tidak)
const readline = require("readline");

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

// SIMULASI DATABASE: Array berisi 2 User
const databaseUsers = [
  {
    username: "pakbudi",
    password: "123",
    akunTerkunci: true, // USER 1: Terkunci / Terblokir
  },
  {
    username: "siti",
    password: "456",
    akunTerkunci: false, // USER 2: Aktif / Tidak Terkunci
  },
];

console.log("==================================================");
console.log("       SISTEM LOGIN MULTI-USER (NODE.JS)          ");
console.log("==================================================\n");

rl.question("Masukkan Username: ", (inputUser) => {
  rl.question("Masukkan Password: ", (inputPass) => {
    console.log("\n--------------------------------------------------");

    // 1. Cari user di database berdasarkan username yang diketik
    const userDitemukan = databaseUsers.find((u) => u.username === inputUser);

    // 2. Evaluasi Kondisi secara Spesifik
    if (!userDitemukan) {
      // Kondisi A: Username tidak ada di database sama sekali
      console.log("> LOGIN GAGAL! Username atau Password salah.");
    } else if (userDitemukan.akunTerkunci) {
      // Kondisi B: Username ketemu, TAPI akunnya statusnya TERKUNCI (true)
      console.log(
        `> AKUN TERBLOKIR! Halo ${userDitemukan.username}, akun Anda sedang ditangguhkan.`,
      );
    } else if (userDitemukan.password !== inputPass) {
      // Kondisi C: Akun tidak terblokir, TAPI password-nya salah
      console.log("> LOGIN GAGAL! Username atau Password salah.");
    } else {
      // Kondisi D: Username ketemu, Akun TIDAK terkunci, & Password BENAR
      console.log(
        `> LOGIN BERHASIL! Selamat datang kembali, ${userDitemukan.username}!`,
      );
    }

    console.log("--------------------------------------------------\n");

    rl.close();
  });
});
