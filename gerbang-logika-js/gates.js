// gates.js

// 1. AND
const gateAND = (a, b) => Boolean(a && b);

// 2. OR
const gateOR = (a, b) => Boolean(a || b);

// 3. NOT
const gateNOT = (a) => !Boolean(a);

// 4. NAND
const gateNAND = (a, b) => !gateAND(a, b);

// 5. NOR
const gateNOR = (a, b) => !gateOR(a, b);

// 6. XOR (Nilainya beda = true)
const gateXOR = (a, b) => Boolean(a ^ b);

// 7. XNOR (Nilainya sama = true)
const gateXNOR = (a, b) => a === b; // Menggunakan pembandingan langsung agar mudah dibaca

// Export semua fungsi agar bisa dipakai di file main.js
module.exports = {
  gateAND,
  gateOR,
  gateNOT,
  gateNAND,
  gateNOR,
  gateXOR,
  gateXNOR,
};
