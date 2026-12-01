const board= document.getElementById("container");
const resetBtn= document.getElementById("reset");
const clearBtn= document.getElementById("clear");

function createGrid(size){
    board.innerHTML="";
    const squareSize = 500 / size; 
    for(let i=0; i < size; i++){
    for(let j=0; j < size; j++){
        const newCellElement= document.createElement("div");
        newCellElement.classList.add("grid-square");
        newCellElement.style.height= `${squareSize}px`;
        newCellElement.style.width= `${squareSize}px`;
        board.appendChild(newCellElement);
        newCellElement.addEventListener("mouseover", e =>{
            newCellElement.style.backgroundColor= "red";
        })
    }
}
}


resetBtn.addEventListener("click", ()=>{
    let userValue= prompt("Please enter grid size", "Maximum 100");
    userValue=Number(userValue);

    if (!Number.isInteger(userValue) || userValue <= 0 || userValue > 100) {
        alert("Please enter a valid number between 1 and 100");
        return;
    }
    createGrid(userValue);
})
createGrid(16);   

clearBtn.addEventListener("click", ()=>{
    document.querySelectorAll(".grid-square").forEach(square =>{
        square.style.backgroundColor= "";
    })
})

