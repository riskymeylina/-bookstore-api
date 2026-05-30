const express = require('express');
const app = express();

const productRoutes = require('./routes/products');

app.use(express.json());

app.use('/api/products', productRoutes);

app.get('/', (req, res) => {
    res.send('REST API Bookstore Berjalan');
});

const PORT = 3000;

app.listen(PORT, () => {
    console.log(`Server berjalan di http://localhost:${PORT}`);
});