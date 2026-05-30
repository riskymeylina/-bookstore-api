const express = require('express');
const router = express.Router();
const db = require('../db');


// GET /api/products
// Menampilkan semua produk
router.get('/', (req, res) => {

    const sql = 'SELECT * FROM products';

    db.query(sql, (err, results) => {

        if (err) {
            return res.status(500).json({
                message: 'Gagal mengambil data produk',
                error: err
            });
        }

        res.status(200).json({
            message: 'Data produk berhasil diambil',
            data: results
        });
    });
});


// POST /api/products
// Menambahkan produk baru
router.post('/', (req, res) => {

    const { name, price, stock, category } = req.body;

    const sql = `
        INSERT INTO products (name, price, stock, category)
        VALUES (?, ?, ?, ?)
    `;

    db.query(
        sql,
        [name, price, stock, category],
        (err, result) => {

            if (err) {
                return res.status(500).json({
                    message: 'Gagal menambahkan produk',
                    error: err
                });
            }

            res.status(201).json({
                message: 'Produk berhasil ditambahkan',
                productId: result.insertId
            });
        }
    );
});


// PUT /api/products/:id
// Update harga dan stok produk
router.put('/:id', (req, res) => {

    const id = req.params.id;
    const { price, stock } = req.body;

    const sql = `
        UPDATE products
        SET price = ?, stock = ?
        WHERE id = ?
    `;

    db.query(
        sql,
        [price, stock, id],
        (err, result) => {

            if (err) {
                return res.status(500).json({
                    message: 'Gagal mengupdate produk',
                    error: err
                });
            }

            res.status(200).json({
                message: 'Produk berhasil diupdate'
            });
        }
    );
});


// DELETE /api/products/:id
// Menghapus produk berdasarkan ID
router.delete('/:id', (req, res) => {

    const id = req.params.id;

    const sql = 'DELETE FROM products WHERE id = ?';

    db.query(sql, [id], (err, result) => {

        if (err) {
            return res.status(500).json({
                message: 'Gagal menghapus produk',
                error: err
            });
        }

        res.status(200).json({
            message: 'Produk berhasil dihapus'
        });
    });
});

module.exports = router;