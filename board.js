const r = require('raylib');
const g = require('./boardGeometry');

const create = (x, y) => {
    return {
        x,
        y,
        cellSize: 70,
        cells: [
            [0, 1, 0, 1, 0, 1, 0, 1],
            [1, 0, 1, 0, 1, 0, 1, 0],
            [0, 1, 0, 1, 0, 1, 0, 1],
            [0, 0, 0, 0, 0, 0, 0, 0],
            [0, 0, 0, 0, 0, 0, 0, 0],
            [2, 0, 2, 0, 2, 0, 2, 0],
            [0, 2, 0, 2, 0, 2, 0, 2],
            [2, 0, 2, 0, 2, 0, 2, 0],
        ],
        selectedCoin: {
            row: null, column: null, isSelected: false
        }
    }
}


const drawSelectedCoin = ({ x: boardX, y: boardY, selectedCoin, cellSize }) => {
    const x = boardX + selectedCoin.column * cellSize + cellSize / 2;
    const y = boardY + selectedCoin.row * cellSize + cellSize / 2;

    r.DrawCircleLines(x, y, 35, r.RED)
}

const drawCoin = (row, column, { x: boardX, y: boardY, cellSize, cells }) => {
    if (cells[row][column] === 0) return;

    const x = boardX + column * cellSize + cellSize / 2;
    const y = boardY + row * cellSize + cellSize / 2;
    const color = cells[row][column] === 1 ? r.BLUE : r.RED;

    r.DrawCircle(x, y, 25, color);
}

const drawCell = (row, column, cellSize, boardX, boardY) => {
    const color = (row + column) % 2 === 0 ? r.WHITE : r.ORANGE;

    r.DrawRectangle(boardX + column * cellSize, boardY + row * cellSize, cellSize, cellSize, color);
}

const drawBorder = (board) => {
    const x = board.x - 5;
    const y = board.y - 5;
    const length = board.cells.length * board.cellSize + 10;
    const lineWidth = 5;

    r.DrawRectangleLinesEx({ x, y, width: length, height: length }, lineWidth, r.BLACK);
}

const draw = (board) => {
    const { cells, cellSize, x: boardX, y: boardY } = board;

    drawBorder(board);

    for (let row = 0; row < cells.length; row++) {
        for (let column = 0; column < cells.length; column++) {
            drawCell(row, column, cellSize, boardX, boardY);
            drawCoin(row, column, board);

            if (board.selectedCoin.isSelected) drawSelectedCoin(board);
        }

    }
}


module.exports = {
    create, draw
}