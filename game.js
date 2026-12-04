const r = require("raylib");
const b = require('./board');
const g = require('./boardGeometry');

const setup = () => {
    const WIDTH = 760;
    const HEIGHT = 760;
    const TITLE = "Checkers";
    const FPS = 5;

    const game = {
        winner: null,
        status: false,
        board: b.create(100, 100),
        currentPlayer: {
            player: 1,
            selectedCoin: {
                row: null, column: null, isSelected: false
            },
            destination: { row: null, column: null },
            didCapture: false,
        }
    }

    r.SetTraceLogLevel(r.LOG_NONE);
    r.InitWindow(WIDTH, HEIGHT, TITLE);
    r.SetTargetFPS(FPS);

    return { WIDTH, HEIGHT, TITLE, FPS, game };
}

const isdestinationValid = (cells, cp) => {
    const { destination: d } = cp
    const { row: sRow, column: sCol } = cp.selectedCoin;
    const isCellEmpty = cells[d.row][d.column] === 0;

    if (cp.player === 1) {
        const isStepValid = d.row === sRow + 1 && (d.column === sCol - 1 || d.column === sCol + 1);
        const isCaptureValid = d.row === sRow + 2 && (d.column === sCol - 2 || d.column === sCol + 2)
            && (cells[sRow + 1][sCol - 1] === 2 || cells[sRow + 1][sCol + 1] === 2);

        if ((isStepValid || isCaptureValid) && isCellEmpty) {
            return true;
        }
    }

    if (cp.player === 2) {
        const isStepValid = d.row === sRow - 1 && (d.column === sCol - 1 || d.column === sCol + 1);
        const isCaptureValid = d.row === sRow - 2 && (d.column === sCol - 2 || d.column === sCol + 2)
            && (cells[sRow - 1][sCol - 1] === 1 || cells[sRow - 1][sCol + 1] === 1);

        if ((isStepValid || isCaptureValid) && isCellEmpty) {
            return true;
        }
    }

    return false;
}

const resetSelectedCoin = (selectedCoin) => {
    selectedCoin.row = null
    selectedCoin.column = null;
    selectedCoin.isSelected = false;

    return selectedCoin;
}

const changeCoinPosition = (cp, cells) => {
    cells[cp.destination.row][cp.destination.column] = cp.player;
    cells[cp.selectedCoin.row][cp.selectedCoin.column] = 0;

    return cells;
}

const changeSelectionStatus = (board, cp) => {
    const { row, column } = g.toBoardCoords(r.GetMousePosition(), board);

    if (board.cells[row][column] === cp.player) {
        cp.selectedCoin.row = row;
        cp.selectedCoin.column = column;
        cp.selectedCoin.isSelected = true;
    }
}

const removeCoin = (cp, cells) => {
    const row = (cp.selectedCoin.row + cp.destination.row) / 2;
    const column = (cp.selectedCoin.column + cp.destination.column) / 2;

    cells[row][column] = 0;
}

const hasCaptured = (cp) => {
    const rowDifference = cp.destination.row - cp.selectedCoin.row;

    if (rowDifference === 2 || rowDifference === -2) {
        return true;
    }

    return false;
}

const hasDestinationSelected = (isCoinSeleted) => {
    return isCoinSeleted && r.IsMouseButtonPressed(r.MOUSE_BUTTON_LEFT);
}

const updateDestination = (destination, board) => {
    const destCoords = g.toBoardCoords(r.GetMousePosition(), board);
    destination.row = destCoords.row;
    destination.column = destCoords.column;
}

const updateGameStatus = (currentPlayer, board) => {
    const { selectedCoin } = currentPlayer;

    changeCoinPosition(currentPlayer, board.cells);
    currentPlayer.didCapture = hasCaptured(currentPlayer);

    if (currentPlayer.didCapture) {
        removeCoin(currentPlayer, board.cells);
        currentPlayer.player = currentPlayer.player === 1 ? 2 : 1;
    }

    resetSelectedCoin(selectedCoin);
    currentPlayer.player = currentPlayer.player === 1 ? 2 : 1;

}

const update = (world) => {
    const { board, currentPlayer, } = world.game;
    const { destination } = currentPlayer;
    const { selectedCoin } = currentPlayer;

    if (r.IsMouseButtonPressed(r.MOUSE_BUTTON_LEFT)) {
        changeSelectionStatus(board, currentPlayer);
    }

    if (hasDestinationSelected(selectedCoin.isSelected)) {
        updateDestination(destination, board);
        const isMoveValid = isdestinationValid(board.cells, currentPlayer);

        if (isMoveValid) {
            updateGameStatus(currentPlayer, board, selectedCoin, destination);
        }
    }
}

const spotSelectedCoin = ({ x: boardX, y: boardY, cellSize }, selectedCoin) => {
    const x = boardX + selectedCoin.column * cellSize + cellSize / 2;
    const y = boardY + selectedCoin.row * cellSize + cellSize / 2;

    r.DrawRing({ x, y }, 30, 33, 0, 360, 100, r.WHITE)
}

const drawTurns = (cp) => {
    const text = cp.player === 1 ? 'PLAYER 1' : 'PLAYER 2'
    const color = cp.player === 1 ? r.BLUE : r.RED;
    r.DrawText("TURN: ", 240, 30, 40, r.BLACK)
    r.DrawText(text, 380, 30, 40, color)
}

const drawPlayerNames = () => {
    r.DrawText('Player 1', 100, 70, 20, r.BLUE);
    r.DrawText('Player 2', 100, 670, 20, r.RED);
}

const draw = (world) => {
    const { board, currentPlayer } = world.game;
    r.BeginDrawing();
    r.ClearBackground(r.WHITE);

    b.draw(board);
    drawTurns(currentPlayer);
    drawPlayerNames()

    if (currentPlayer.selectedCoin.isSelected)
        spotSelectedCoin(board, currentPlayer.selectedCoin);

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







