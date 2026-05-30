const mysql = require('mysql2');

const db = mysql.createConnection({
    host: 'localhost',
    user: 'root',
    password: '',
    database: 'bookstore_db'
});

db.connect((err) => {
    if (err) {
        console.error('Koneksi database gagal!');
        console.error(err);
        return;
    }

    console.log('Koneksi database berhasil!');
});

module.exports = db;