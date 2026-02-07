const bricksSketch = (p) => {
    p.setup = function () {
        p.createCanvas(500, 400);
        p.noLoop(); // We only need to draw once (bricks don't move!)
    };

    p.draw = function () {
        p.background(220);

        // 🧱 BRICK SETTINGS - Change these to customize your wall!
        let brickWidth = 60;   // How wide is each brick?
        let brickHeight = 25;  // How tall is each brick?
        let gap = 3;           // Space between bricks
        let cornerRadius = 3;  // Rounded corners

        // 🎨 Brick colors
        p.fill(178, 102, 68);  // Terracotta color
        p.stroke(139, 69, 42); // Darker outline

        // 📏 Calculate how many bricks we need
        // We add extra bricks (+2) to make sure we fill the whole canvas
        let columns = Math.ceil(p.width / (brickWidth + gap)) + 2;
        let rows = Math.ceil(p.height / (brickHeight + gap)) + 1;

        for (let row = 0; row < rows; row++) {
            let y = row * (brickHeight + gap);

            let offset = 0;
            if (row % 2 === 1) {
                offset = (brickWidth + gap) / 2;
            }

            for (let col = 0; col < columns; col++) {
                let x = col * (brickWidth + gap) - offset;
                p.rect(x, y, brickWidth, brickHeight, cornerRadius);
            }
        }

        p.fill(89, 183, 55);
        p.rect(0, 350, 500, 100);
    };



};

new p5(bricksSketch, 'bricks-container');