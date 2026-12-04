const r = require("raylib");

const setup = () => {
    const WIDTH = 800;
    const HEIGHT = 800;
    const TITLE = "Checkers";
    const FPS = 5;

    const board = {
        x: 100, y: 100,
        cellSize: 50,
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

const draw = (world) => {
    const { board } = world;
    r.BeginDrawing();
    r.ClearBackground(r.WHITE);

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

