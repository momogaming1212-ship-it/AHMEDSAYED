function showPage(id) {
    document.getElementById('main-content').style.display = 'none';
    document.querySelectorAll('.page').forEach(p => p.style.display = 'none');
    document.getElementById(id).style.display = 'block';
    window.scrollTo(0,0);
}

function hidePage() {
    document.getElementById('main-content').style.display = 'block';
    document.querySelectorAll('.page').forEach(p => p.style.display = 'none');
}

// Stars background
const canvas = document.getElementById("space");
const ctx = canvas.getContext("2d");
let stars = [];

function init() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    stars = [];

    for (let i = 0; i < 150; i++) {
        stars.push({
            x: Math.random() * canvas.width,
            y: Math.random() * canvas.height,
            r: Math.random() * 1.5,
            v: 0.1 + Math.random() * 0.4
        });
    }
}

function draw() {
    ctx.fillStyle = "#0a0a0a";
    ctx.fillRect(0,0,canvas.width,canvas.height);

    stars.forEach(s => {
        ctx.beginPath();
        ctx.fillStyle = "white";
        ctx.arc(s.x, s.y, s.r, 0, Math.PI*2);
        ctx.fill();
        s.y += s.v;
        if (s.y > canvas.height) s.y = 0;
    });

    requestAnimationFrame(draw);
}

window.addEventListener("resize", init);
init();
draw();

// Top button
let btn = document.getElementById("topBtn");
window.onscroll = () => {
    btn.style.display = window.scrollY > 300 ? "block" : "none";
};

btn.onclick = () => window.scrollTo({top:0, behavior:"smooth"});