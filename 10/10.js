document.addEventListener('DOMContentLoaded', () => {
  const mainImg = document.querySelector('#mainimg > img');
  const thumImg = document.querySelectorAll('#thumimg > img');
  const resetBt = document.querySelector('#bt> button');

  thumImg.forEach(thum => {
    thum.addEventListener('click', () => {
      mainImg.setAttribute('src', thum.getAttribute('src'));
      mainImg.setAttribute('alt', thum.getAttribute('alt'));
    });
  })

  resetBt.addEventListener('click', (e) => {
    e.preventDefault();
    mainImg.setAttribute('src', '../img/what.png');
    mainImg.setAttribute('alt', 'what');
  })

  for (let thum of thumImg) {
    thum.addEventListener('click', () => {
      mainImg.setAttribute('src', thum.getAttribute('src'));
      mainImg.setAttribute('alt', thum.getAttribute('alt'));
    });
  }
})


