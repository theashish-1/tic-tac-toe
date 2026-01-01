const boxes = document.querySelectorAll(".box");
const gameInfo = document.querySelector(".game-info");
const newGameBtn = document.querySelector(".btn");
// console.log(gameInfo);

let currentPlayer;
let gameGrid;

const winningPosition = [
    [0,1,2],
    [3,4,5],
    [6,7,8],
    [0,3,6],
    [1,4,7],
    [2,5,8],
    [0,4,8],
    [2,4,6]
]

function initGame(){
    currentPlayer = "X";
    gameGrid = ["","","","","","","","","",""];

    //empty the boxes in UI
    boxes.forEach( (box,index) =>{
        box.innerHTML = "";
        boxes[index].style.pointerEvents = 'all'
        // boxes[index].style.removeBackground="";

        //removing game color after win and click of new game button 
        box.classList.remove('win')
    })
    newGameBtn.classList.remove("active");
    gameInfo.innerText = `Current Player - ${currentPlayer}`;
}
initGame();
boxes.forEach( (box,index) => {
    box.addEventListener('click' ,()=>{
        handelClick(index)
    })  
});
function handelClick(index){
    if(gameGrid[index]==""){
        boxes[index].innerHTML = currentPlayer; //boxes updating the ui
        gameGrid[index]=currentPlayer;// handles js logic
        boxes[index].style.pointerEvents = "none"       
         //swap player 
        swapTurn();
        //check if there is a winner
        checkGameOver()
    }
    
}
function swapTurn(){
    if(currentPlayer == 'X'){
        currentPlayer = 'O';
    }else{
        currentPlayer = 'X'
    }
    gameInfo.innerHTML = `Current player - ${currentPlayer}`;


}
function checkGameOver(){
    let answer = ""

    winningPosition.forEach((position)=>{
        if( (gameGrid[position[0]] !=="" || gameGrid[position[1]] !== "" || gameGrid[position[2]]!=="")
            && (gameGrid[position[0]] == gameGrid[position[1]]) && (gameGrid[position[1]] == gameGrid[position[2]])){
                
                //check if winner is x
                if(gameGrid[position[0]] == "X"){
                    answer = "X"
                }else{
                    answer = "O"
                }
                boxes.forEach( (box)=>{
                    box.style.pointerEvents = "none"
                })
                //now we know the X/O winner
                boxes[position[0]].classList.add('win')
                boxes[position[1]].classList.add('win')
                boxes[position[2]].classList.add('win')

        }
           
    })
    if(answer !=""){
        gameInfo.innerHTML = `Winner - ${answer}`
        newGameBtn.classList.add("active")
        return;
        
    }
    //tie case 
    let filledcount = 0;
    gameGrid.forEach( (value)=>{
        if(value !==""){
            filledcount++;
        }
    })
    if(answer === "" && filledcount ==9){
        gameInfo.innerHTML = `Tie !`
        newGameBtn.classList.add("active")
    }
}
function removeBackground(){
    boxes.style.remove("win")
}
newGameBtn.addEventListener('click',initGame)
