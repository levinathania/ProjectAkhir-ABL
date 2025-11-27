console.log("FILE LOADED"); 
const express = require('express');
console.log("EXPRESS LOADED");
const axios = require('axios');
console.log("AXIOS LOADED");
const app = express();
console.log("APP CREATED");
app.use(express.json());

const RESEP_SERVICE = 'http://localhost:3001';
const OBAT_SERVICE = 'http://localhost:3002';

// Tambah resep → koordinasi dengan resep service + ambil daftar obat
app.post('/gateway/resep', async (req, res) => {
  try {
    const daftar = await axios.get(`${RESEP_SERVICE}/obat`);
    const simpan = await axios.post(`${RESEP_SERVICE}/tambah`, req.body);

    res.json({
      daftarObat: daftar.data.daftarObat,
      message: simpan.data.message
    });
  } catch (err) {
    res.status(500).json({ error: "Gagal koordinasi API" });
  }
});

// Update status obat → diteruskan ke obat service
app.put('/gateway/obat/status', async (req, res) => {
  try {
    const result = await axios.put(`${OBAT_SERVICE}/status`, req.body);
    res.json({ message: result.data.message });
  } catch (err) {
    res.status(500).json({ error: "Gagal mengubah status obat" });
  }
});

app.listen(3000, () => console.log("API Gateway running on port 3000"));