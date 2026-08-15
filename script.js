var typed = new Typed(".auto-type", {

    strings: [
        "Pwograme",
        "Devlope",
        "Responsab Power Music"
    ],

    typeSpeed: 150,
    backSpeed: 150,
    loop: true
});

const hamburger = document.getElementById("hamburger");
const navLinks = document.getElementById("navLinks");

hamburger.addEventListener("click", function () {
    navLinks.classList.toggle("show");
});

let hero = document.querySelector(".hero");

let images = [
    "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTNMiZe24NvokljNolxuLAzQ2IY49Gnl4wAShvLw7WHWg&s=10",
    "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS5-WCT8J6qPI3pnfcTgYEimVgb3jhRSr0jciCaHXIVrw&s=10",
    "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS2OXplKB1V2udyLa32ih6gDVcuXyV8PvkZd3TWcZnC7w&s=10"
];

let index = 0;

setInterval(function () {

    index++;

    if(index >= images.length){
        index = 0;
    }

    hero.style.backgroundImage = `url(${images[index]})`;

}, 3000);


































































































































