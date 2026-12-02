const fileService = require('./fileService');

let dataFilePath;

const init = (filePath) => {
    dataFilePath = filePath;
};

const findAll = (title, position) => {
    let players = fileService.readData(dataFilePath);
    if (title) {
        players = players.filter(player =>
            player.title.toLowerCase().includes(title.toLowerCase())
        );
    }
    if (position) {
        players = players.filter(player =>
            player.position.toLowerCase() === position.toLowerCase()
        );
    }
    return players;
};

const findOne = (id) => {
    const players = fileService.readData(dataFilePath);
    return players.find(player => player.id === id);
};

const create = (playerData) => {
    const players = fileService.readData(dataFilePath);

    const newId = players.length > 0
        ? Math.max(...players.map(p => p.id)) + 1
        : 1;

    const newPlayer = { id: newId, ...playerData };
    players.push(newPlayer);
    fileService.writeData(dataFilePath, players);

    return newPlayer;
};

const update = (id, playerData) => {
    const players = fileService.readData(dataFilePath);
    const index = players.findIndex(p => p.id === id);

    if (index === -1) return null;

    players[index] = { ...players[index], ...playerData, id };
    fileService.writeData(dataFilePath, players);

    return players[index];
};

const remove = (id) => {
    const players = fileService.readData(dataFilePath);
    const filteredPlayers = players.filter(p => p.id !== id);

    if (filteredPlayers.length === players.length) {
        return false;
    }

    fileService.writeData(dataFilePath, filteredPlayers);
    return true;
};

module.exports = { init, findAll, findOne, create, update, remove };
