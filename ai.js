const AI = (() => {

  const getBestMove = (board, aiMark, humanMark) => {

    const minimax = (newBoard, isMaximizing) => {

      const winner = checkWinner(newBoard);

      if (winner === aiMark) return 10;
      if (winner === humanMark) return -10;
      if (!newBoard.includes("")) return 0;

      if (isMaximizing) {
        let bestScore = -Infinity;

        newBoard.forEach((cell, i) => {
          if (cell === "") {
            newBoard[i] = aiMark;
            let score = minimax(newBoard, false);
            newBoard[i] = "";
            bestScore = Math.max(score, bestScore);
          }
        });

        return bestScore;
      } else {
        let bestScore = Infinity;

        newBoard.forEach((cell, i) => {
          if (cell === "") {
            newBoard[i] = humanMark;
            let score = minimax(newBoard, true);
            newBoard[i] = "";
            bestScore = Math.min(score, bestScore);
          }
        });

        return bestScore;
      }
    };

    const checkWinner = (b) => {
      const wins = [
        [0,1,2],[3,4,5],[6,7,8],
        [0,3,6],[1,4,7],[2,5,8],
        [0,4,8],[2,4,6]
      ];

      for (let [a,b1,c] of wins) {
        if (b[a] && b[a] === b[b1] && b[a] === b[c]) {
          return b[a];
        }
      }

      return null;
    };

    let bestScore = -Infinity;
    let move;

    board.forEach((cell, i) => {
      if (cell === "") {
        board[i] = aiMark;
        let score = minimax(board, false);
        board[i] = "";
        if (score > bestScore) {
          bestScore = score;
          move = i;
        }
      }
    });

    return move;
  };

  return { getBestMove };

})();
