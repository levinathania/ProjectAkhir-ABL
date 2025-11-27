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

// GET daftar obat (ambil dari obat-service, bukan dari database local)
app.get('/obat', async (req, res) => {
  try {
    const response = await axios.get("http://localhost:3002/daftar");
    return res.json({ daftarObat: response.data.daftar });
  } catch (err) {
    return res.status(500).json({ error: "Gagal mengambil daftar obat" });
  }
});

// POST simpan resep ke MySQL
app.post('/tambah', (req, res) => {
  const { dokter, pasien, obat } = req.body;

  const query = "INSERT INTO resep (nama_pasien, dokter, tanggal, keterangan) VALUES (?, ?, NOW(), ?)";
  db.query(query, [pasien, dokter, `Resep untuk ${pasien}`], (err, result) => {
    if (err) {
      console.log(err);
      return res.status(500).json({ error: "Gagal tambah resep" });
    }

    const resep_id = result.insertId;

    // INSERT obat ke resep_obat
    const q2 = "INSERT INTO resep_obat (resep_id, nama_obat, dosis) VALUES (?, ?, ?)";
    db.query(q2, [resep_id, obat, "default"], () => {
      return res.json({ message: "Resep berhasil disimpan", id: resep_id });
    });
  });
});

app.listen(3001, () => console.log("Resep Service running on port 3001"));
