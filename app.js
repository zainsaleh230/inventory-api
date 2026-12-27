const express = require('express');
const app = express();

app.use(express.json());

app.get('/health', (req, res) => {
    res.json({ status: 'running' });
});

app.post('/stock', (req, res) => {
    const { quantity, sold } = req.body || {};

    if (!Number.isInteger(quantity) ||
        !Number.isInteger(sold) ||
        quantity < 0 || sold < 0 ||
        sold > quantity) {
        return res.status(400).json({
            error: 'Invalid input'
        });
    }

    res.json({ remaining: quantity - sold });
});

if (require.main === module) {
    app.listen(3000, '0.0.0.0');
}

module.exports = app;