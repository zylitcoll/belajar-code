// Database Pura-pura
const databaseUsers = [
  {
    username: "pakbudi",
    password: "123",
    akunTerkunci: true, // USER 1: Terkunci
  },
  {
    username: "siti",
    password: "456",
    akunTerkunci: false, // USER 2: Aktif
  },
];

// Tangkap elemen dari HTML
const loginForm = document.getElementById("loginForm");
const usernameInput = document.getElementById("username");
const passwordInput = document.getElementById("password");
const messageBox = document.getElementById("messageBox");

// Tangani saat tombol diklik / form dikirim
loginForm.addEventListener("submit", function (event) {
  event.preventDefault(); // Cegah reload halaman

  const inputUser = usernameInput.value;
  const inputPass = passwordInput.value;

  // Cari user di database
  const userDitemukan = databaseUsers.find(
    (user) => user.username === inputUser,
  );

  // EVALUASI LOGIKA & TAMPILKAN HASIL DI LAYAR
  if (!userDitemukan) {
    messageBox.textContent = "LOGIN GAGAL! Username tidak ditemukan.";
  } else if (userDitemukan.akunTerkunci) {
    messageBox.textContent = `AKUN TERBLOKIR! Halo ${userDitemukan.username}, akun Anda sedang ditangguhkan.`;
  } else if (userDitemukan.password !== inputPass) {
    messageBox.textContent = "LOGIN GAGAL! Password yang Anda masukkan salah.";
  } else {
    messageBox.textContent = `LOGIN BERHASIL! Selamat datang kembali, ${userDitemukan.username}! 🎉`;
  }
});
