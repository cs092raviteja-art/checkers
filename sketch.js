const r = require("raylib");

const setup = () => {
    const WIDTH = 760;
    const HEIGHT = 760;
    const TITLE = "Checkers";
    const FPS = 5;

    const board = {
        x: 100, y: 100,
        cellSize: 70,
        cells: [
            [0, 1, 0, 1, 0, 1, 0, 1],
            [1, 0, 1, 0, 1, 0, 1, 0],
            [0, 1, 0, 1, 0, 1, 0, 1],
            [0, 0, 0, 0, 0, 0, 0, 0],
            [0, 0, 0, 0, 0, 0, 0, 0],
            [0, 2, 0, 2, 0, 2, 0, 2],
            [2, 0, 2, 0, 2, 0, 2, 0],
            [0, 2, 0, 2, 0, 2, 0, 2],
        ],
    }

    r.SetTraceLogLevel(r.LOG_NONE);
    r.InitWindow(WIDTH, HEIGHT, TITLE);
    r.SetTargetFPS(FPS);

    return { WIDTH, HEIGHT, TITLE, FPS, board };
}


const update = (world) => {

}

const drawCoin = (row, column, { x: boardX, y: boardY, cellSize, cells }) => {
    if (cells[row][column] === 0) return;
    const x = boardX + column * cellSize + cellSize / 2;
    const y = boardY + row * cellSize + cellSize / 2;
    const color = cells[row][column] === 1 ? r.BLUE : r.RED;
    r.DrawCircle(x, y, 25, color)
}

const drawCell = (row, column, cellSize, boardX, boardY) => {
    const color = (row + column) % 2 === 0 ? r.WHITE : r.ORANGE;
    r.DrawRectangle(boardX + column * cellSize, boardY + row * cellSize, cellSize, cellSize, color);
}

const drawBoard = (board) => {
    const { cells, cellSize, x: boardX, y: boardY } = board;
    for (let row = 0; row < cells.length; row++) {
        for (let column = 0; column < cells.length; column++) {
            drawCell(row, column, cellSize, boardX, boardY);
            drawCoin(row, column, board);
        }

    }
}

const drawBorder = (board) => {
    const x = board.x - 5;
    const y = board.y - 5;
    const length = board.cells.length * board.cellSize + 10;
    const lineWidth = 5;
    r.DrawRectangleLinesEx({ x, y, width: length, height: length }, lineWidth, r.BLACK);
}

const draw = (world) => {
    const { board } = world;
    r.BeginDrawing();
    r.ClearBackground(r.WHITE);
    drawBoard(board);
    drawBorder(board);
    r.EndDrawing();

}

const running = () => {
    return !r.WindowShouldClose();
}

const teardown = () => {
    r.CloseWindow();
}

module.exports = {
    running,
    setup,
    update,
    draw,
    teardown,
};

