// 1. grab the glass from the page BRO I FORGOT THIS AND COULDNT FIGURE OUT WHY IT WASNT WORKING
const glass = document.querySelector(".magnifying-glass");

// 2. remember where the glass is (x and y)
let x = 0;
let y = 0;

// 3. when a key is pressed...
document.onkeydown = function (event) {
    // a. ignore keys that aren't arrows
    if (!event.key.includes("Arrow")) {
        return;
    }

    event.preventDefault();

    // b. update: change x and y
    if (event.key === "ArrowUp") {
        y -= 10;
    } else if (event.key === "ArrowDown") {
        y += 10;
    } else if (event.key === "ArrowLeft") {
        x -= 10;
    } else if (event.key === "ArrowRight") {
        x += 10;
    }





    // c. limit: don't let them leave the desk
    if (x < 0) {
        x = 0;
    }
    if (x > 600) {
        x = 600;
    }
    if (y < 0) {
        y = 0;
    }
    if (y > 300) {
        y = 300;
    }
    // d. move: put the glass at the new position
    glass.style.left = x + "px";
    glass.style.top = y + "px";
};