const toBoardCoords = (coords, { x: boardX, y: boardY, cellSize }) => {
    const column = Math.floor((coords.x - boardX) / cellSize);
    const row = Math.floor((coords.y - boardY) / cellSize);

    return { row, column }
}

module.exports = {
    toBoardCoords,
}