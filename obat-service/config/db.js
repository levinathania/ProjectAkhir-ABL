const mysql = require("mysql2");

const db = mysql.createConnection({
  host: "127.0.0.1",
  user: "root",
  password: "",
  database: "db_obat"
});

// langsung connect saat file di-load
db.connect(err => {
  if (err) {
    console.log("Koneksi DB gagal:", err.message);
  } else {
    console.log("Connected → db_obat");
  }
});

module.exports = db;
