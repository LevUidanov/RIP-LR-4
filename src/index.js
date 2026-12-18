const express = require('express');
const path = require('path');
const playersRouter = require('./routes/players');
const playersService = require('./services/playersService');

const app = express();
const PORT = 3000;

const DATA_FILE_PATH = path.join(__dirname, 'data/players.json');

playersService.init(DATA_FILE_PATH);

app.use(express.json());

app.use((req, res, next) => {
    console.log(`[${new Date().toISOString()}] ${req.method} ${req.url}`);
    next();
});

if (process.env.LAB5_CORS === '1') {
    app.use('/players', (req, res, next) => {
        if (req.get('Origin') === 'http://127.0.0.1:5500') {
            res.set('Access-Control-Allow-Origin', 'http://127.0.0.1:5500');
        }
        res.vary('Origin');
        next();
    });
}

app.use('/players', playersRouter);
app.use(express.static(path.join(__dirname, '../public')));

app.use((req, res) => {
    res.status(404).json({ error: 'Маршрут не найден' });
});

app.use((err, req, res, next) => {
    console.error(err);
    res.status(500).json({ error: 'Внутренняя ошибка сервера' });
});

app.listen(PORT, () => {
    console.log(`Сервер запущен по адресу http://localhost:${PORT}`);
});
