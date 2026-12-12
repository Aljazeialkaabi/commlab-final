let shutter = new Audio("assets/shutter.mp3");
shutter.volume = 0.4;
let svgNS = "http://www.w3.org/2000/svg";

let background = document.getElementById("film-background");
let frameGroup = document.getElementById("film-frames");
let holeGroup = document.getElementById("film-holes");

let projects = ["Website", "Comic", "Sound", "Video"];

// navigation for ecah of my pages
let projectLinks = [
    "website.html",
    "comic.html",
    "sound.html",
    "video.html"
];

let frames = [];
let labels = [];
let holes = [];

let motion = { phase: 0 };

// Create the project frames and titles

for (let i = 0; i < 4; i++) {

    let frame = document.createElementNS(svgNS, "path");
    frame.setAttribute("class", "project-frame");
    frameGroup.appendChild(frame);
    frames.push(frame);


    // making ach project clickable
   frame.addEventListener("click", function() {

    shutter.play().catch(function() {});

    document.getElementById("flash").classList.add("active");

    setTimeout(function() {
        window.location.href = projectLinks[i];
    }, 300);

});


    let label = document.createElementNS(svgNS, "text");
    label.setAttribute("class", "project-label");
    label.textContent = projects[i];
    frameGroup.appendChild(label);
    labels.push(label);
}

// Create the film holes

for (let i = 0; i < 48; i++) {
    let hole = document.createElementNS(svgNS, "path");
    hole.setAttribute("class", "film-hole");
    holeGroup.appendChild(hole);
    holes.push(hole);
}

// Use a sine wave to move the film up and down

function wave(x) {
    return 150 + Math.sin(x * 0.006 - motion.phase) * 35;
}

// Draw the curved shapes

function curvedShape(start, end, top, bottom) {

    let shape = "M " + start + " " + (wave(start) + top);

    for (let x = start; x <= end; x += 5) {
        shape += " L " + x + " " + (wave(x) + top);
    }

    shape += " L " + end + " " + (wave(end) + top);

    for (let x = end; x >= start; x -= 5) {
        shape += " L " + x + " " + (wave(x) + bottom);
    }

    shape += " L " + start + " " + (wave(start) + bottom);
    shape += " Z";

    return shape;
}

// Update the film strip

function updateFilm() {

    background.setAttribute("d", curvedShape(0, 1200, -85, 85));

    // Project frames and titles

    for (let i = 0; i < 4; i++) {

        let start = i * 300 + 8;
        let end = start + 284;
        let center =(start + end) / 2;;

        frames[i].setAttribute("d", curvedShape(start, end, -60, 60));

        labels[i].setAttribute("x", center);
        labels[i].setAttribute("y", wave(center));
    }
 // Film holes

    for (let i = 0; i < 24; i++) {

        let x = i * 50 + 15;

        holes[i].setAttribute("d", curvedShape(x, x + 22, -78, -66));

        holes[i + 24].setAttribute("d", curvedShape(x, x + 22, 66, 78));
    }
}

    // Animate the film strip

updateFilm();

gsap.to(motion, {
        phase: Math.PI * 2,
        duration: 6,
        repeat: -1,
        ease: "none",
        onUpdate: updateFilm
    });

// Mobile menu

let menu = document.getElementById("menu");
let navLinks = document.getElementById("nav-links");

menu.addEventListener("click", function () {
    navLinks.classList.toggle("active");
});

//resources to not lose
//https://gsap.com/docs/v3/GSAP/gsap.to()/ 
//https://developer.mozilla.org/en-US/docs/Web/SVG/Tutorials/SVG_from_scratch/Paths
//https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Math/sin
//https://gsap.com/docs/v3/
//https://developer.mozilla.org/en-US/docs/Web/SVG/Tutorials/SVG_from_scratch 
//https://developer.mozilla.org/en-US/docs/Web/API/Document/createElementNS
