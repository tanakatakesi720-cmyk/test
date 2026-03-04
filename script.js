const canvas = document.getElementById("game");
const ctx = canvas.getContext("2d");

const BLOCK_SIZE = 30;
const COLS = 10;
const ROWS = 20;

// ===== テトリミノ定義 =====
const TETROMINOS = [
  [[1,1,1,1]],                 // I
  [[1,1],[1,1]],               // O
  [[0,1,0],[1,1,1]],           // T
  [[0,1,1],[1,1,0]],           // S
  [[1,1,0],[0,1,1]],           // Z
  [[1,0,0],[1,1,1]],           // J
  [[0,0,1],[1,1,1]]            // L
];

// ===== 盤面 =====
let board = Array.from({ length: ROWS }, () =>
  Array(COLS).fill(0)
);

// ===== 現在のブロック =====
let piece = randomPiece();
let pieceX = 3;
let pieceY = 0;

function randomPiece() {
  const index = Math.floor(Math.random() * TETROMINOS.length);
  return TETROMINOS[index];
}

function drawCell(x, y, color) {
  ctx.fillStyle = color;
  ctx.fillRect(x * BLOCK_SIZE, y * BLOCK_SIZE, BLOCK_SIZE, BLOCK_SIZE);
  ctx.strokeStyle = "#222";
  ctx.strokeRect(x * BLOCK_SIZE, y * BLOCK_SIZE, BLOCK_SIZE, BLOCK_SIZE);
}

function drawBoard() {
  for (let r = 0; r < ROWS; r++) {
    for (let c = 0; c < COLS; c++) {
      if (board[r][c]) drawCell(c, r, "cyan");
    }
  }
}

function drawPiece() {
  for (let r = 0; r < piece.length; r++) {
    for (let c = 0; c < piece[r].length; c++) {
      if (piece[r][c]) drawCell(pieceX + c, pieceY + r, "yellow");
    }
  }
}

function draw() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  drawBoard();
  drawPiece();
}

function collision(offsetX = 0, offsetY = 0) {
  for (let r = 0; r < piece.length; r++) {
    for (let c = 0; c < piece[r].length; c++) {
      if (piece[r][c]) {
        let newX = pieceX + c + offsetX;
        let newY = pieceY + r + offsetY;

        if (
          newX < 0 ||
          newX >= COLS ||
          newY >= ROWS ||
          (newY >= 0 && board[newY][newX])
        ) {
          return true;
        }
      }
    }
  }
  return false;
}

function merge() {
  for (let r = 0; r < piece.length; r++) {
    for (let c = 0; c < piece[r].length; c++) {
      if (piece[r][c]) {
        board[pieceY + r][pieceX + c] = 1;
      }
    }
  }
}

function resetPiece() {
  piece = randomPiece();
  pieceY = 0;
  pieceX = 3;
}

function update() {
  if (!collision(0, 1)) {
    pieceY++;
  } else {
    merge();
    resetPiece();
  }
  draw();
}

setInterval(update, 500);

// ===== キーボード =====
document.addEventListener("keydown", (e) => {
  if (e.key === "ArrowLeft" && !collision(-1, 0)) pieceX--;
  if (e.key === "ArrowRight" && !collision(1, 0)) pieceX++;
  if (e.key === "ArrowDown" && !collision(0, 1)) pieceY++;
  draw();
});

// ===== タップ操作 =====
canvas.addEventListener("touchstart", (e) => {
  const touchX = e.touches[0].clientX;
  const width = window.innerWidth;

  if (touchX < width / 3 && !collision(-1, 0)) pieceX--;
  else if (touchX > width * 2 / 3 && !collision(1, 0)) pieceX++;
  else if (!collision(0, 1)) pieceY++;

  draw();
});

draw();