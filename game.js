const r = require("raylib");
const b = require('./board');
const g = require('./boardGeometry');

const setup = () => {
    const WIDTH = 760;
    const HEIGHT = 760;
    const TITLE = "Checkers";
    const FPS = 5;

    const board = b.create(100, 100)
    const currentPlayer = {
        player: 1,
        destination: { row: null, column: null },
        isMoveValid: false
    }

    r.SetTraceLogLevel(r.LOG_NONE);
    r.InitWindow(WIDTH, HEIGHT, TITLE);
    r.SetTargetFPS(FPS);

    return { WIDTH, HEIGHT, TITLE, FPS, board, currentPlayer };
}

const isdestinationValid = (cells, dest, selCoin, currentPlayer) => {
    let isPositionValid = (dest.column === selCoin.column + 1 || dest.column === selCoin.column - 1);

    switch (currentPlayer.player) {
        case 1:
            isPositionValid = dest.row === selCoin.row + 1 && isPositionValid;

            break;
        case 2:
            isPositionValid = dest.row === selCoin.row - 1 && isPositionValid;

            break;
    }

    return isPositionValid;
}

const resetSelectedCoin = (selectedCoin) => {
    selectedCoin.row = null
    selectedCoin.column = null;
    selectedCoin.isSelected = false;

    return selectedCoin;
}

const changeCoinPosition = (destination, currentPlayer, { cells, selectedCoin }) => {
    cells[destination.row][destination.column] = currentPlayer.player;
    cells[selectedCoin.row][selectedCoin.column] = 0;

    return cells;
}


const changeSelectionStatus = (board, currentPlayer) => {
    const { row, column } = g.toBoardCoords(r.GetMousePosition(), board);

    if (board.cells[row][column] === currentPlayer.player) {
        board.selectedCoin.row = row;
        board.selectedCoin.column = column;
        board.selectedCoin.isSelected = true;
    }
}

const update = (world) => {
    const { board, currentPlayer, } = world;

    if (r.IsMouseButtonPressed(r.MOUSE_BUTTON_LEFT)) {
        changeSelectionStatus(board, currentPlayer);
    }

    if (board.selectedCoin.isSelected && r.IsMouseButtonPressed(r.MOUSE_BUTTON_LEFT)) {
        const destination = g.toBoardCoords(r.GetMousePosition(), board);
        const isValid = isdestinationValid(board.cells, destination, board.selectedCoin, currentPlayer);

        if (isValid) {
            changeCoinPosition(destination, currentPlayer, board);
            resetSelectedCoin(board.selectedCoin);
            currentPlayer.player = currentPlayer.player === 1 ? 2 : 1;
        }
    }
}

const drawTurns = (currentPlayer) => {
    const text = currentPlayer.player === 1 ? 'TURN: PLAYER 1' : 'TURN: PLAYER 2'
    r.DrawText(text, 270, 50, 30, r.BLACK)
}

const draw = (world) => {
    const { board } = world;
    r.BeginDrawing();
    r.ClearBackground(r.WHITE);
    b.draw(board);
    drawTurns(world.currentPlayer)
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



