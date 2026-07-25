

alert("You are the most beautiful thing that ever happened to me.\n\n— A ❤️");

const canvas = document.getElementById("canvas");
const ctx = canvas.getContext("2d");

function resize() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
}
resize();

window.addEventListener("resize", resize);

const words = [];
const text = "I Love You";

function heart(t) {
    return {
        x: 16 * Math.pow(Math.sin(t), 3),
        y: -(13 * Math.cos(t)
            - 5 * Math.cos(2 * t)
            - 2 * Math.cos(3 * t)
            - Math.cos(4 * t))
    };
}

for (let i = 0; i < 900; i++) {

    let t = Math.random() * Math.PI * 2;

    let p = heart(t);

    words.push({

        x: p.x * 10,

        y: p.y * 10,

        z: (Math.random() - 0.5) * 220,

        text: text

    });

}

let angle = 0;

function draw() {

    ctx.clearRect(0, 0, canvas.width, canvas.height);

    angle += 0.03;

    let cos = Math.cos(angle);
    let sin = Math.sin(angle);

    words.forEach(p => {

        let x = p.x * cos - p.z * sin;
        let z = p.x * sin + p.z * cos;

        let scale = 400 / (400 + z);

        let sx = canvas.width / 2 + x * scale;
        let sy = canvas.height / 2 + p.y * scale;

        ctx.save();

        ctx.translate(sx, sy);

        ctx.scale(scale, scale);

        ctx.fillStyle = "#ffb6d9";
        ctx.shadowColor = "#ff8fc4";
        ctx.shadowBlur = 10;
        ctx.font = "16px Arial";
        ctx.textAlign = "center";

        ctx.fillText(p.text, 0, 0);

        ctx.restore();

    });

    requestAnimationFrame(draw);

}

draw();