document.addEventListener('DOMContentLoaded', () => {
  const htmlImg = document.querySelector('#ihtml > img');   // 메인 이미지
  const prevBtn = document.querySelector('#pre');           // 이전 버튼
  const nextBtn = document.querySelector('#next');          // 다음 버튼

  // 이미지 목록 배열
  const images = [
    "../img/html.png",
    "../img/css.png",
    "../img/js.png",
    "../img/react.png"
  ];

  let index = 0; // 현재 인덱스

  // 이미지 변경 함수 + 버튼 상태 업데이트
  function showImage(i) {
    htmlImg.setAttribute('src', images[i]);

    // 첫 번째일 때 이전 버튼 비활성화
    if (index === 0) {
      prevBtn.style.visibility = "hidden";  // 공간 유지하면서 숨김
    } else {
      prevBtn.style.visibility = "visible";
    }

    // 마지막일 때 다음 버튼 비활성화
    if (index === images.length - 1) {
      nextBtn.style.visibility = "hidden";  // 공간 유지하면서 숨김
    } else {
      nextBtn.style.visibility = "visible";
    }
  }

  // 초기 이미지 표시
  showImage(index);

  // 이전 버튼 클릭 시
  prevBtn.addEventListener('click', (e) => {
    e.preventDefault();
    if (index > 0) {
      index--;
      showImage(index);
    }
  });

  // 다음 버튼 클릭 시
  nextBtn.addEventListener('click', (e) => {
    e.preventDefault();
    if (index < images.length - 1) {
      index++;
      showImage(index);
    }
  });
});
