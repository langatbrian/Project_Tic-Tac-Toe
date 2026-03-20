// 1️⃣ Get HTML elements
const player1Input = document.getElementById('player1');
const player2Input = document.getElementById('player2');
const aiToggle = document.getElementById('aiToggle');
const startBtn = document.getElementById('startBtn');
const restartBtn = document.getElementById('restartBtn');
const scoreX = document.getElementById("scoreX");
const scoreO = document.getElementById("scoreO");
const statusText = document.getElementById("status");
const currentPlayerText = document.getElementById("currentPlayer");
const boardDiv = document.getElementById("gameBoard");

// 2️⃣ Highlight current player
function setActivePlayer(playerMark) {
  scoreX.classList.toggle('active', playerMark === 'X');
  scoreO.classList.toggle('active', playerMark === 'O');
}

// 3️⃣ Gameboard module
const Gameboard = (() => {
  let board = ["", "", "", "", "", "", "", "", ""];

  const getBoard = () => [...board];
  const placeMark = (index, mark) => {
    if (board[index] === "") {
      board[index] = mark;
      return true;
    }
    return false;
  };
  const reset = () => {
    board = ["", "", "", "", "", "", "", "", ""];
  };

  return { getBoard, placeMark, reset };
})();

// 4️⃣ Player factory
const Player = (name, mark) => ({ name, mark });

// 5️⃣ GameController module
const GameController = (() => {
  let players = [];
  let currentPlayerIndex = 0;
  let gameOver = false;
  let vsAI = true;
  let winningCells = [];
  let scores = { X: 0, O: 0 };

  const startGame = (p1Name, p2Name, aiMode = true) => {
    players = [
      Player(p1Name || "Player 1", "X"),
      Player(p2Name || "Player 2", "O")
    ];
    currentPlayerText.textContent = `Current Turn: ${getCurrentPlayer().name}`;

    currentPlayerIndex = 0;
    gameOver = false;
    winningCells = [];
    vsAI = aiMode;
    Gameboard.reset();

    setActivePlayer(getCurrentPlayer().mark);
  };
    //
    currentPlayerTextContent = 'Current Turn: ${getCurrentPlayer().name';
  const getCurrentPlayer = () => players[currentPlayerIndex];

  const switchPlayer = () => {
    currentPlayerIndex = currentPlayerIndex === 0 ? 1 : 0;
    setActivePlayer(getCurrentPlayer().mark);
  };

  const checkWinner = () => {
    const b = Gameboard.getBoard();
    const winPatterns = [
      [0,1,2],[3,4,5],[6,7,8],
      [0,3,6],[1,4,7],[2,5,8],
      [0,4,8],[2,4,6]
    ];

    for (let pattern of winPatterns) {
      const [a,b1,c] = pattern;
      if (b[a] && b[a] === b[b1] && b[a] === b[c]) {
        winningCells = pattern;
        return true;
      }
    }
    return false;
  };

  const playTurn = (index) => {
    if (gameOver) return;

    const player = getCurrentPlayer();

    if (Gameboard.placeMark(index, player.mark)) {
      if (checkWinner()) {
        gameOver = true;
        scores[player.mark]++;
        return `${player.name} wins!`;
      }

      if (!Gameboard.getBoard().includes("")) {
        gameOver = true;
        return "It's a tie!";
      }

      switchPlayer();

      // Optional: AI logic
      if (vsAI && getCurrentPlayer().mark === "O") {
        // Simple random AI for portfolio (replace with smart AI later)
        const emptyCells = Gameboard.getBoard()
          .map((c,i)=>c===""?i:null)
          .filter(i=>i!==null);
        const aiMove = emptyCells[Math.floor(Math.random()*emptyCells.length)];
        Gameboard.placeMark(aiMove, "O");

        if (checkWinner()) {
          gameOver = true;
          scores["O"]++;
          return "AI wins!";
        }

        if (!Gameboard.getBoard().includes("")) {
          gameOver = true;
          return "It's a tie!";
        }

        switchPlayer();
      }
    }
  };

  return { startGame, playTurn, getCurrentPlayer, winningCells, scores };
})();

// 6️⃣ DisplayController module
const DisplayController = (() => {
  const render = () => {
    boardDiv.innerHTML = "";

    Gameboard.getBoard().forEach((cell, index) => {
      const div = document.createElement("div");
      div.classList.add("cell");
      div.textContent = cell;

      if (GameController.winningCells.includes(index)) {
        div.classList.add("win");
      }

      div.addEventListener("click", () => {
        const result = GameController.playTurn(index);
        render();

        if (result) {
  statusText.textContent = result;
  currentPlayerText.textContent = "Game Over";
} else {
  const current = GameController.getCurrentPlayer().name;

  statusText.textContent = current + "'s turn";
  currentPlayerText.textContent = `Current Turn: ${current}`;
}

      boardDiv.appendChild(div);
    });

    // Update scoreboard
    scoreX.textContent = `Player X: ${GameController.scores.X}`;
    scoreO.textContent = `Player O: ${GameController.scores.O}`;
  };

  return { render };
})();

// 7️⃣ Event listeners
startBtn.addEventListener("click", () => {
  const p1 = player1Input.value;
  const p2 = player2Input.value;
  const aiMode = aiToggle.checked;

  GameController.startGame(p1, p2, aiMode);
  DisplayController.render();
});

restartBtn.addEventListener("click", () => {
  const aiMode = aiToggle.checked;
  GameController.startGame("", "", aiMode);
  DisplayController.render();
  currentPlayerText.textContent = `Current Turn: ${GameController.getCurrentPlayer().name}`;
});
