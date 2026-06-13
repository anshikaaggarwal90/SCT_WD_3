const cells = document.querySelectorAll(".cell");
const statusText = document.getElementById("status");

const friendBtn = document.getElementById("friendBtn");
const aiBtn = document.getElementById("aiBtn");

const restartBtn = document.getElementById("restartBtn");

let board = ["","","","","","","","",""];

let currentPlayer = "X";

let gameActive = false;

let aiMode = false;

const winPatterns = [

    [0,1,2],
    [3,4,5],
    [6,7,8],

    [0,3,6],
    [1,4,7],
    [2,5,8],

    [0,4,8],
    [2,4,6]

];

friendBtn.addEventListener("click",()=>{

    aiMode = false;

    resetGame();

    statusText.textContent =
    "Friend Mode : Player X Turn";

});

aiBtn.addEventListener("click",()=>{

    aiMode = true;

    resetGame();

    statusText.textContent =
    "AI Mode : Your Turn (X)";

});

cells.forEach(cell=>{

    cell.addEventListener("click",handleClick);

});

restartBtn.addEventListener("click",resetGame);

function handleClick(){

    const index =
    this.getAttribute("data-index");

    if(
        board[index] !== "" ||
        !gameActive
    ){
        return;
    }

    makeMove(index,currentPlayer);

    if(
        aiMode &&
        currentPlayer === "O" &&
        gameActive
    ){
        setTimeout(aiMove,500);
    }
}

function makeMove(index,player){

    board[index] = player;

    cells[index].textContent = player;

    if(checkWinner(player)){

        if(aiMode){

            if(player === "X"){
                statusText.textContent =
                "🎉 You Win!";
            }else{
                statusText.textContent =
                "🤖 AI Wins!";
            }

        }else{

            statusText.textContent =
            `🎉 Player ${player} Wins!`;

        }

        gameActive = false;

        return;
    }

    if(!board.includes("")){

        statusText.textContent =
        "🤝 Draw Match";

        gameActive = false;

        return;
    }

    currentPlayer =
    currentPlayer === "X"
    ? "O"
    : "X";

    if(aiMode){

        if(currentPlayer === "X"){

            statusText.textContent =
            "Your Turn";

        }else{

            statusText.textContent =
            "AI Thinking...";
        }

    }else{

        statusText.textContent =
        `Player ${currentPlayer} Turn`;
    }
}

function aiMove(){

    let empty = [];

    board.forEach((value,index)=>{

        if(value === ""){
            empty.push(index);
        }

    });

    const randomIndex =
    empty[Math.floor(
        Math.random()*empty.length
    )];

    makeMove(randomIndex,"O");
}

function checkWinner(player){

    return winPatterns.some(pattern=>{

        return pattern.every(index=>{

            return board[index] === player;

        });

    });

}

function resetGame(){

    board =
    ["","","","","","","","",""];

    currentPlayer = "X";

    gameActive = true;

    cells.forEach(cell=>{

        cell.textContent = "";

    });

}