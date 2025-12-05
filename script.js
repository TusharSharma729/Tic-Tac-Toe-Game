let boxes = document.querySelectorAll(".box");
let startGameBtn = document.querySelector("#start-btn");
let newGameBtn = document.querySelector("#new-btn");
let stopGameBtn = document.querySelector("#stop-btn");
let resumeGameBtn = document.querySelector("#resume-btn");
let msgContainer = document.querySelector(".msg-container");
let msg = document.querySelector("#msg");

let turnO = true; //playerX, playerO
let count = 0; //To Track Draw

const winPatterns = [
  [0, 1, 2],
  [0, 3, 6],
  [0, 4, 8],
  [1, 4, 7],
  [2, 5, 8],
  [2, 4, 6],
  [3, 4, 5],
  [6, 7, 8],
];

const startGame = () => {
  boxes.forEach((box) => {
    box.disabled = false;
    msg.innerHTML = "Game Started! First Move: <b>'O'</b>";
    startGameBtn.disabled = true;
    startGameBtn.classList.add("hide");
    newGameBtn.classList.add("hide");
    stopGameBtn.classList.remove("hide");
    newGameBtn.disabled = false;
    stopGameBtn.disabled = false;

  });
}

const stopGame = () => {
  boxes.forEach((box) => {
    box.disabled = true;
    msg.innerHTML = "Game Stopped!";
    resumeGameBtn.disabled = false;
    newGameBtn.classList.remove("hide");
    resumeGameBtn.classList.remove("hide");
    stopGameBtn.classList.add("hide");

  });
}

const resumeGame = () => {
  boxes.forEach((box) => {
    if (box.innerHTML === "") {
      box.disabled = false;
    }

    if (turnO) {
      msg.innerHTML = "Game Resumed! Next Move: <b>'O'<b>";
    } else {
      msg.innerHTML = "Game Resumed! Next Move: <b>'X'<b>";
    }
    stopGameBtn.classList.remove("hide");
    resumeGameBtn.disabled = true;
    resumeGameBtn.classList.add("hide");
    newGameBtn.classList.add("hide");

  });
}

const newGame = () => {
  if (turnO) {
    msg.innerHTML = "New Game! First Move: <b>'O'<b>";
  } else {
    msg.innerHTML = "New Game! First Move: <b>'X'<b>";
  }
  count = 0;
  stopGameBtn.disabled = false;
  newGameBtn.classList.add("hide");
  resumeGameBtn.classList.add("hide");
  stopGameBtn.classList.remove("hide");

  enableBoxes();
};

boxes.forEach((box) => {
  box.addEventListener("click", () => {
    if (turnO) {
      //playerO 
      box.style.color = "#C2095A";
      box.innerHTML = "<b>O<b>";
      msg.innerHTML = "Next Move: <b>'X'<b>";
      turnO = false;

    } else {
      //playerX
      box.style.color = "#090446";
      box.innerHTML = "<b>X<b>";
      msg.innerHTML = "Next Move: <b>'O'<b>";
      turnO = true;
    }
    box.disabled = true;
    count++;

    let isWinner = checkWinner();

    if (count === 9 && !isWinner) {
      gameDraw();
    }
  });
});

const gameDraw = () => {
  msg.innerHTML = "Game Draw!";
  resumeGameBtn.disabled = true;
  stopGameBtn.disabled = true;
  newGameBtn.classList.remove("hide");
  stopGameBtn.classList.add("hide");

  disableBoxes();
};

const disableBoxes = () => {
  for (let box of boxes) {
    box.disabled = true;
  }
};

const enableBoxes = () => {
  for (let box of boxes) {
    box.disabled = false;
    box.innerHTML = "";
  }
};

const showWinner = (winner) => {
  msg.innerHTML = `Congratulations! Winner is: <b>'</b>${winner}<b>'</b>`;
  resumeGameBtn.disabled = true;
  stopGameBtn.disabled = true;
  newGameBtn.classList.remove("hide");
  stopGameBtn.classList.add("hide");

  disableBoxes();
};

const checkWinner = () => {
  for (let pattern of winPatterns) {
    let pos1Val = boxes[pattern[0]].innerHTML;
    let pos2Val = boxes[pattern[1]].innerHTML;
    let pos3Val = boxes[pattern[2]].innerHTML;

    if (pos1Val != "" && pos2Val != "" && pos3Val != "") {
      if (pos1Val === pos2Val && pos2Val === pos3Val) {
        showWinner(pos1Val);
        return true;
      }
    }
  }
};

startGameBtn.addEventListener("click", startGame);
newGameBtn.addEventListener("click", newGame);
stopGameBtn.addEventListener("click", stopGame);
resumeGameBtn.addEventListener("click", resumeGame);
