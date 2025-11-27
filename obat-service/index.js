console.log("FILE LOADED"); 
const express = require('express');
console.log("EXPRESS LOADED");
const axios = require('axios');
console.log("AXIOS LOADED");
const app = express();
console.log("APP CREATED");
app.use(express.json());

// CONNECT DB
const db = require("./config/db");

db.connect(err => {
  if (err) {
    console.log("Koneksi DB gagal:", err.message);
    process.exit(1); // stop server kalau DB gagal
  } else {
    console.log("Connected → db_obat");

    // Start server setelah DB connect
    app.listen(3002, () => console.log("Obat Service running on port 3002"));
  }
});

// GET daftar obat (untuk resep-service)
app.get("/daftar", (req, res) => {
  const sql = "SELECT nama FROM obat";
  db.query(sql, (err, rows) => {
    if (err) return res.status(500).json({ error: "DB error" });
    res.json({ daftar: rows.map(r => r.nama) });
  });
});

// UPDATE status obat ke MySQL
app.put('/status', (req, res) => {
  const { namaObat, status } = req.body;

  const sql = "UPDATE obat SET status = ? WHERE nama = ?";
  db.query(sql, [status, namaObat], (err, result) => {
    if (err) {
      return res.json({ success: false, message: "DB error" });
    }
    if (result.affectedRows === 0) {
      return res.json({ success: false, message: "Obat tidak ditemukan" });
    }
    res.json({ success: true, message: "Status obat berhasil diubah" });
  });
});

app.listen(3002, () => console.log("Obat Service running on port 3002"));