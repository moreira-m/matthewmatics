const vaseSketch = (p) => {
    p.setup = function () {
        p.createCanvas(500, 400);
        p.noLoop();
    };

    p.draw = function () {
        p.background(220);

        p.rect(200, 200, 30, 80,);
        p.rect(400, 200, 30, 80,);
        p.rect(200, 170, 230, 30, 20, 20, 0, 0);
    }
}

new p5(vaseSketch, 'vase-container');
