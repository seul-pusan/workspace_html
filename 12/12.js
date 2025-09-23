document.addEventListener('DOMContentLoaded', () => {
  const grid = document.querySelector('#grid');
  const msg = document.querySelector('#msg');
  const btshuffle = document.querySelector('#btshuffle');

  let bomIndex = null;
  let started = false;
  let safeCount = 0;

  const cell = grid.querySelectorAll('button');

  btshuffle.addEventListener('click', () => {
    bomIndex = Math.floor(Math.random() * 9);
    started = true;
    safeCount = 0;
    msg.textContent = "Game Start!"

    cell.forEach((cell, i) => {
      cell.textContent = i + 1;
      cell.disabled = false;
    });
  });

  cell.forEach((cell, i) => {
    cell.addEventListener('click', () => {
      if (!started) {
        msg.textContent = "Please shuffle Bomb!";
        return;
      }

      if (i == bomIndex) {
        cell.textContent = "🤯";
        msg.textContent = "Fail!";
        endGame();
      }
      else {
        cell.textContent = "😌";
        cell.disabled = true;
        safeCount++;
        if (safeCount === 8) {
          msg.textContent = "Success!";
          endGame();
        }

      }
    });
  });

  function endGame() {
    started = false;
    cell.forEach(cell => cell.disabled = true);
  }
});
