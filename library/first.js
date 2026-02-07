const cubesSketch = (p) => {
    p.setup = function () {
        p.createCanvas(500, 400);
        p.noLoop();
    };

    p.draw = function () {
        p.background(255);

        let size = 40;
        let h = size * Math.sin(p.PI / 6);
        let w = size * Math.cos(p.PI / 6);

        for (let y = 0; y < p.height + size; y += size * 1.5) {
            for (let x = 0; x < p.width + size; x += w * 2) {

                let xOffset = 0;
                let rowNumber = Math.floor(y / (size * 1.5));
                if (rowNumber % 2 === 1) {
                    xOffset = w;
                }

                drawCube(p, x + xOffset, y, size);
            }
        }
    };

    function drawCube(p, x, y, size) {
        let h = size * Math.sin(p.PI / 6);
        let w = size * Math.cos(p.PI / 6);

        p.fill(250, 200, 200);
        p.quad(x, y, x + w, y - h, x, y - 2 * h, x - w, y - h);

        p.fill(200, 100, 100);
        p.quad(x, y, x - w, y - h, x - w, y + size - h, x, y + size);

        p.fill(200, 50, 50);
        p.quad(x, y, x + w, y - h, x + w, y + size - h, x, y + size);
    }
};

new p5(cubesSketch, 'cubes-container');
