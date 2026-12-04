const r = require("raylib");

const setup = () => {

    const FPS = 5;


    r.SetTraceLogLevel(r.LOG_NONE);
    r.InitWindow(800, 800, "Checkers");
    r.SetTargetFPS(FPS);

    return {};
}


const update = (world) => {


}

const draw = (world) => {

    r.BeginDrawing();
    r.ClearBackground(r.GREEN);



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

