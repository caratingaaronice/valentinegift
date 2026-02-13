const noBtn = document.querySelector(".no");
const yesBtn = document.querySelector(".yes");
const question = document.querySelector(".question");


let scale = 1;

// List of GIFs to show together
const gifs = [
    "https://i.pinimg.com/originals/b4/d9/a0/b4d9a0a39107e1cee325ef1fa09e1b14.gif",
    "https://i.pinimg.com/originals/a3/58/e2/a358e2ca581efb8af03a0af15f4f9457.gif",
    "https://i.pinimg.com/originals/7e/e9/cb/7ee9cb56d05929b822a49a7bc050eb31.gif"

];

// Move "No" randomly when hovered
noBtn.addEventListener("mouseover", () => {
    const x = Math.random() * (window.innerWidth - noBtn.offsetWidth);
    const y = Math.random() * (window.innerHeight - noBtn.offsetHeight);

    noBtn.style.position = "absolute";
    noBtn.style.left = x + "px";
    noBtn.style.top = y + "px";
});

// Make "No" smaller when clicked
noBtn.addEventListener("click", () => {
    scale -= 0.2;

    if (scale > 0) {
        noBtn.style.transform = `scale(${scale})`;
    } else {
        noBtn.style.display = "none";
    }
});

// YES CLICK EFFECT
yesBtn.addEventListener("click", () => {

    question.innerHTML = "FINALLYYY !! 💕 Happy Valentine’s Day TINNNN 💖";
    yesBtn.style.display = "none";
    noBtn.style.display = "none";

    document.body.style.background = "linear-gradient(to right, #ff9a9e, #fecfef)";

    showAllGIFs();       // show GIFs
    startHeartExplosion(); // start hearts

    // Play the song
    const song = document.getElementById("valentineSong");
    song.play();
});

function showAllGIFs() {
    // Hide the original main image
    const mainImage = document.querySelector("#mainImage");
    mainImage.style.display = "none";

    // Create new images for the GIFs
    gifs.forEach(src => {
        const img = document.createElement("img");
        img.src = src;
        img.style.width = "200px";
        img.style.margin = "10px";
        img.style.display = "inline-block";

        // Append to body
        document.body.appendChild(img);
    });
}
function showAllGIFs() {
    // Hide the original main image
    const mainImage = document.querySelector("#mainImage");
    mainImage.style.display = "none";

    // Select the container
    const container = document.querySelector("#gifContainer");
    container.innerHTML = ""; // clear previous content if any

    // Make container use flexbox
    container.style.display = "flex";
    container.style.justifyContent = "center"; // center horizontally
    container.style.gap = "20px"; // space between GIFs
    container.style.marginTop = "20px"; // optional spacing from question

    // Add GIFs
    gifs.forEach(src => {
        const img = document.createElement("img");
        img.src = src;
        img.style.width = "200px"; // adjust size
        img.style.display = "inline-block";

        container.appendChild(img);
    });
}


function startHeartExplosion() {
    let count = 0;

    const interval = setInterval(() => {
        createHeart();
        count++;

        if (count > 100) {
            clearInterval(interval);
        }
    }, 100);
}

function createHeart() {
    const heart = document.createElement("div");

    heart.innerHTML = "💖";
    heart.style.position = "absolute";
    heart.style.fontSize = Math.random() * 25 + 20 + "px";
    heart.style.left = window.innerWidth / 2 + "px";
    heart.style.top = window.innerHeight / 2 + "px";
    heart.style.transition = "all 2s ease-out";
    heart.style.pointerEvents = "none";

    document.body.appendChild(heart);

    setTimeout(() => {
        heart.style.left = Math.random() * window.innerWidth + "px";
        heart.style.top = Math.random() * window.innerHeight + "px";
        heart.style.opacity = "0";
    }, 50);

    setTimeout(() => {
        heart.remove();
    }, 2000);
}
