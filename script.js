document.addEventListener("DOMContentLoaded", () => {
  const gridDisplay = document.querySelector(".grid");
  const scoreDisplay = document.getElementById("score");
  const resultDisplay = document.getElementById("result");
  let squares = [];
  const width = 4;
  let score = 0;

  function getTile(i) {
    return parseInt(squares[i].dataset.value || "0", 10);
  }
  function setTile(i, val) {
    squares[i].dataset.value = val;
    squares[i].innerHTML = val === 0 ? "" : val;
  }

  //create the playing board
  function createBoard() {
    for (let i = 0; i < width * width; i++) {
      square = document.createElement("div");
      gridDisplay.appendChild(square);
      squares.push(square);
      setTile(i, 0);
    }
    generate();
    generate();
  }
  createBoard();

  //generate a new number
  function generate() {
    randomNumber = Math.floor(Math.random() * squares.length);
    if (getTile(randomNumber) === 0) {
      setTile(randomNumber, 2);
      checkForGameOver();
    } else generate();
  }

  function moveRight() {
    for (let i = 0; i < 16; i++) {
      if (i % 4 === 0) {
        let row = [
          getTile(i),
          getTile(i + 1),
          getTile(i + 2),
          getTile(i + 3),
        ];
        let filteredRow = row.filter((num) => num);
        let missing = 4 - filteredRow.length;
        let zeros = Array(missing).fill(0);
        let newRow = zeros.concat(filteredRow);
        setTile(i, newRow[0]);
        setTile(i + 1, newRow[1]);
        setTile(i + 2, newRow[2]);
        setTile(i + 3, newRow[3]);
      }
    }
  }

  function moveLeft() {
    for (let i = 0; i < 16; i++) {
      if (i % 4 === 0) {
        let row = [
          getTile(i),
          getTile(i + 1),
          getTile(i + 2),
          getTile(i + 3),
        ];
        let filteredRow = row.filter((num) => num);
        let missing = 4 - filteredRow.length;
        let zeros = Array(missing).fill(0);
        let newRow = filteredRow.concat(zeros);
        setTile(i, newRow[0]);
        setTile(i + 1, newRow[1]);
        setTile(i + 2, newRow[2]);
        setTile(i + 3, newRow[3]);
      }
    }
  }

  function moveUp() {
    for (let i = 0; i < 4; i++) {
      let column = [
        getTile(i),
        getTile(i + width),
        getTile(i + width * 2),
        getTile(i + width * 3),
      ];
      let filteredColumn = column.filter((num) => num);
      let missing = 4 - filteredColumn.length;
      let zeros = Array(missing).fill(0);
      let newColumn = filteredColumn.concat(zeros);
      setTile(i, newColumn[0]);
      setTile(i + width, newColumn[1]);
      setTile(i + width * 2, newColumn[2]);
      setTile(i + width * 3, newColumn[3]);
    }
  }

  function moveDown() {
    for (let i = 0; i < 4; i++) {
      let column = [
        getTile(i),
        getTile(i + width),
        getTile(i + width * 2),
        getTile(i + width * 3),
      ];
      let filteredColumn = column.filter((num) => num);
      let missing = 4 - filteredColumn.length;
      let zeros = Array(missing).fill(0);
      let newColumn = zeros.concat(filteredColumn);
      setTile(i, newColumn[0]);
      setTile(i + width, newColumn[1]);
      setTile(i + width * 2, newColumn[2]);
      setTile(i + width * 3, newColumn[3]);
    }
  }

  function combineRow() {
    for (let i = 0; i < 15; i++) {
      let a = getTile(i), b = getTile(i + 1);
      if (a && a === b) {
        setTile(i, a + b);
        setTile(i + 1, 0);
        score += a + b;
        scoreDisplay.innerHTML = score;
      }
    }
    checkForWin();
  }

  function combineColumn() {
    for (let i = 0; i < 12; i++) {
      let a = getTile(i), b = getTile(i + width);
      if (a && a === b) {
        setTile(i, a + b);
        setTile(i + width, 0);
        score += a + b;
        scoreDisplay.innerHTML = score;
      }
    }
    checkForWin();
  }

  function control(e) {
    if (e.keyCode === 37) {
      keyLeft();
    } else if (e.keyCode === 38) {
      keyUp();
    } else if (e.keyCode === 39) {
      keyRight();
    } else if (e.keyCode === 40) {
      keyDown();
    }
  }
  document.addEventListener("keyup", control);

  function keyRight() {
    moveRight();
    combineRow();
    moveRight();
    generate();
  }

  function keyLeft() {
    moveLeft();
    combineRow();
    moveLeft();
    generate();
  }

  function keyUp() {
    moveUp();
    combineColumn();
    moveUp();
    generate();
  }

  function keyDown() {
    moveDown();
    combineColumn();
    moveDown();
    generate();
  }

  function checkForWin() {
    for (let i = 0; i < squares.length; i++) {
      if (getTile(i) === 2048) {
        resultDisplay.innerHTML = "Kazandın!";
        document.removeEventListener("keyup", control);
        setTimeout(() => clear(), 3000);
      }
    }
  }

  function checkForGameOver() {
    let zeros = 0;
    for (let i = 0; i < squares.length; i++) {
      if (getTile(i) === 0) {
        zeros++;
      }
    }
    if (zeros === 0) {
      resultDisplay.innerHTML = "Kaybettin!";
      document.removeEventListener("keyup", control);
      setTimeout(() => clear(), 3000);
    }
  }

  //clear timer
  function clear() {
    clearInterval(myTimer);
  }

  //add colours - pastel pembe ve mor tonları
  function addColours() {
    for (let i = 0; i < squares.length; i++) {
      let val = getTile(i);
      if (val === 0) {
        squares[i].style.backgroundColor = "#e1bee7";
        squares[i].style.color = "#b39ddb";
      } else if (val === 2) {
        squares[i].style.backgroundColor = "#fce4ec";
        squares[i].style.color = "#6a1b9a";
      } else if (val === 4) {
        squares[i].style.backgroundColor = "#f8bbd9";
        squares[i].style.color = "#6a1b9a";
      } else if (val === 8) {
        squares[i].style.backgroundColor = "#f48fb1";
        squares[i].style.color = "#4a148c";
      } else if (val === 16) {
        squares[i].style.backgroundColor = "#f06292";
        squares[i].style.color = "#fff";
      } else if (val === 32) {
        squares[i].style.backgroundColor = "#ec407a";
        squares[i].style.color = "#fff";
      } else if (val === 64) {
        squares[i].style.backgroundColor = "#e1bee7";
        squares[i].style.color = "#4a148c";
      } else if (val === 128) {
        squares[i].style.backgroundColor = "#ce93d8";
        squares[i].style.color = "#4a148c";
      } else if (val === 256) {
        squares[i].style.backgroundColor = "#ba68c8";
        squares[i].style.color = "#fff";
      } else if (val === 512) {
        squares[i].style.backgroundColor = "#ab47bc";
        squares[i].style.color = "#fff";
      } else if (val === 1024) {
        squares[i].style.backgroundColor = "#9c27b0";
        squares[i].style.color = "#fff";
      } else if (val === 2048) {
        squares[i].style.backgroundColor = "#7b1fa2";
        squares[i].style.color = "#fff";
      }
    }
  }
  addColours();

  var myTimer = setInterval(addColours, 50);
});
