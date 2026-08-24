const container = document.querySelector(".container");
const btn = document.querySelector(".btn");


let numOfSquares = 16;
function createSquares() {

    container.innerHTML = "";

    const totalSquares = numOfSquares * numOfSquares;
    const sizeOfSquares = 960 / numOfSquares;
    for (let i = 1; i <= totalSquares; i++) {

        const square = document.createElement("div");
        square.style.width = `${sizeOfSquares}px`;
        square.style.height = `${sizeOfSquares}px`;
        square.style.border = "2px solid red"
        square.style.boxSizing = "border-box"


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

createSquares();
