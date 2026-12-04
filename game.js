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

const isdestinationValid = (cells, selCoin, cp) => {
    if (cp.player === 1) {
        if (cp.destination.row === selCoin.row + 1) {
            if (cp.destination.column === selCoin.column - 1 || cp.destination.column === selCoin.column + 1) {
                if (cells[cp.destination.row][cp.destination.column] === 0) {
                    return true;
                }
            }
        }
        if (cp.destination.row === selCoin.row + 2) {
            if (cp.destination.column === selCoin.column - 2 || cp.destination.column === selCoin.column + 2) {
                if (cells[cp.destination.row][cp.destination.column] === 0 && cells[selCoin.row + 1][selCoin.column - 1] === 2 || cells[selCoin.row + 1][selCoin.column + 1] === 2) {
                    return true;
                }
            }
        }
    }

    if (cp.player === 2) {
        if (cp.destination.row === selCoin.row - 1) {
            if (cp.destination.column === selCoin.column - 1 || cp.destination.column === selCoin.column + 1) {
                if (cells[cp.destination.row][cp.destination.column] === 0) {
                    return true;
                }
            }
        }
        if (cp.destination.row === selCoin.row - 2) {
            if (cp.destination.column === selCoin.column - 2 || cp.destination.column === selCoin.column + 2) {
                if (cells[cp.destination.row][cp.destination.column] === 0 && cells[selCoin.row - 1][selCoin.column - 1] === 1 || cells[selCoin.row - 1][selCoin.column + 1] === 1) {
                    return true;
                }
            }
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

const changeCoinPosition = (cp, { cells, selectedCoin }) => {
    cells[cp.destination.row][cp.destination.column] = cp.player;
    cells[selectedCoin.row][selectedCoin.column] = 0;

    if (cp.destination.row - selectedCoin.row === 2) {
        cells[selectedCoin.row + 1][(cp.destination.column + selectedCoin.column) / 2] = 0
    }
    if (cp.destination.row - selectedCoin.row === -2) {
        cells[selectedCoin.row - 1][(cp.destination.column + selectedCoin.column) / 2] = 0
    }

    return cells;
}


const changeSelectionStatus = (board, cp) => {
    const { row, column } = g.toBoardCoords(r.GetMousePosition(), board);

    if (board.cells[row][column] === cp.player) {
        board.selectedCoin.row = row;
        board.selectedCoin.column = column;
        board.selectedCoin.isSelected = true;
    }
}

const hasDestinationSelected = (isCoinSeleted) =>
    isCoinSeleted && r.IsMouseButtonPressed(r.MOUSE_BUTTON_LEFT)

const update = (world) => {
    const { board, currentPlayer, } = world;

    if (r.IsMouseButtonPressed(r.MOUSE_BUTTON_LEFT)) {
        changeSelectionStatus(board, currentPlayer);
    }

    if (hasDestinationSelected(board.selectedCoin.isSelected)) {
        currentPlayer.destination = g.toBoardCoords(r.GetMousePosition(), board);
        currentPlayer.isMoveValid = isdestinationValid(board.cells, board.selectedCoin, currentPlayer);

        if (currentPlayer.isMoveValid) {
            changeCoinPosition(currentPlayer, board);

            resetSelectedCoin(board.selectedCoin);
            currentPlayer.player = currentPlayer.player === 1 ? 2 : 1;
        }
    }
}

const drawTurns = (cp) => {
    const text = cp.player === 1 ? 'TURN: PLAYER 1' : 'TURN: PLAYER 2'
    r.DrawText(text, 270, 50, 30, r.BLACK)
}

const spotSelectedCoin = ({ x: boardX, y: boardY, cellSize }, selectedCoin) => {
    const x = boardX + selectedCoin.column * cellSize + cellSize / 2;
    const y = boardY + selectedCoin.row * cellSize + cellSize / 2;

    r.DrawCircleLines(x, y, 35, r.RED)
}

const draw = (world) => {
    const { board } = world;
    r.BeginDrawing();
    r.ClearBackground(r.WHITE);

    b.draw(board);
    drawTurns(world.currentPlayer);

    if (board.selectedCoin.isSelected)
        spotSelectedCoin(board, board.selectedCoin);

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



