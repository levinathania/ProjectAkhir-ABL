const mysql = require("mysql2");

const db = mysql.createConnection({
  host: "127.0.0.1",
  user: "root",
  password: "",
  database: "db_resep"
});

db.connect(err => {
  if (err) throw err;
  console.log("Connected → db_resep");
});

module.exports = db;