const playersService = require('../services/playersService');

const getAllPlayers = (req, res) => {
    const { title, position } = req.query;
    const players = playersService.findAll(title, position);
    res.json(players);
};

const getPlayerById = (req, res) => {
    const id = parseInt(req.params.id);
    const player = playersService.findOne(id);

    if (!player) {
        return res.status(404).json({ error: 'Игрок не найден' });
    }

    res.json(player);
};

const createPlayer = (req, res) => {
    const { src, title, position, text } = req.body;

    if (!src || !title || !position || !text) {
        return res.status(400).json({ error: 'Не все поля заполнены' });
    }

    const newPlayer = playersService.create({ src, title, position, text });
    res.status(201).json(newPlayer);
};

const updatePlayer = (req, res) => {
    const id = parseInt(req.params.id);
    const updatedPlayer = playersService.update(id, req.body);

    if (!updatedPlayer) {
        return res.status(404).json({ error: 'Игрок не найден' });
    }

    res.json(updatedPlayer);
};

const deletePlayer = (req, res) => {
    const id = parseInt(req.params.id);
    const success = playersService.remove(id);

    if (!success) {
        return res.status(404).json({ error: 'Игрок не найден' });
    }

    res.status(204).send();
};

module.exports = {
    getAllPlayers,
    getPlayerById,
    createPlayer,
    updatePlayer,
    deletePlayer
};
