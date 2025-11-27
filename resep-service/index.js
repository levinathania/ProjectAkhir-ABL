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
app.post('/tambah', async (req, res) => {
  const { dokter, pasien, obat, jumlah } = req.body;

  try {
    // 1. Kurangi stok obat
    await axios.put("http://localhost:3002/reduce-stok", {
      namaObat: obat,
      jumlah: jumlah ?? 1
    });

    // 2. Simpan resep ke DB lokal
    const query = "INSERT INTO resep (nama_pasien, dokter, tanggal, keterangan) VALUES (?, ?, NOW(), ?)";
    db.query(query, [pasien, dokter, `Resep untuk ${pasien}`], (err, result) => {
      if (err) return res.status(500).json({ error: "Gagal tambah resep" });

      const resep_id = result.insertId;

      const q2 = "INSERT INTO resep_obat (resep_id, nama_obat, dosis, jumlah) VALUES (?, ?, ?, ?)";
      db.query(q2, [resep_id, obat, "default", jumlah ?? 1], () => {
        return res.json({
          message: "Resep berhasil disimpan",
          id: resep_id
        });
      });
    });

  } catch (err) {
    return res.status(500).json({ error: "Gagal memproses resep atau stok tidak cukup" });
  }
});

app.listen(3001, () => console.log("Resep Service running on port 3001"));
