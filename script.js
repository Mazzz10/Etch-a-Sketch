const container = document.querySelector(".container");
const btn = document.querySelector(".btn");


let numOfSquares = 16;
function createSquares() {

    container.innerHTML = "";

    const totalSquares = numOfSquares * numOfSquares;
    const boardSize = container.clientWidth;
    const sizeOfSquares = boardSize / numOfSquares;
    for (let i = 1; i <= totalSquares; i++) {

        const square = document.createElement("div");
        square.style.width = `${sizeOfSquares}px`;
        square.style.height = `${sizeOfSquares}px`;
        square.style.border = "2px solid black"
        square.style.boxSizing = "border-box"

        square.addEventListener("mouseenter", function () {
            // Generate random RGB values between 0 and 255
            const randomRed = Math.floor(Math.random() * 256);
            const randomGreen = Math.floor(Math.random() * 256);
            const randomBlue = Math.floor(Math.random() * 256);

            // Apply the random color
            square.style.backgroundColor = `rgb(${randomRed}, ${randomGreen}, ${randomBlue})`;
        });

        container.appendChild(square);


    }

}

function newSquares() {
    let newNumOfSquares = Number(prompt("Enter the number of squares (1-100)"));

    if (!Number.isInteger(newNumOfSquares) || newNumOfSquares < 1 || newNumOfSquares > 100) {
        return;
    }

    numOfSquares = newNumOfSquares;
    createSquares();

}

btn.addEventListener("click", newSquares);
window.addEventListener("resize", createSquares);

createSquares();
