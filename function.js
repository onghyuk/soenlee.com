const parents = document.querySelectorAll('.box');

parents.forEach((parent) => {
  const child = parent.querySelector('.subpage');
  
  // .subpage 요소가 있는지 확인
  if (child) {
  
    parent.addEventListener('click', function(event) {
      if (child.style.maxHeight === '0px' || !child.style.maxHeight) {
        child.style.maxHeight = child.scrollHeight + 'px';;
        child.classList.add('expanded');
       

        if(parseInt(child.style.maxHeight) > 100  * window.innerHeight / 100){
          child.style.transition = 'max-height 5s ease';
          smoothScroll(parent, 1000);
        }

        else {
          child.style.transition = 'max-height 1s ease';
          smoothScroll(parent, 1000);
        }

      } 
        else {

          if(parseInt(child.style.maxHeight) > 100  * window.innerHeight / 100){
        child.style.transition = 'max-height 5s ease'; 
        child.style.maxHeight = "0px";
        child.classList.remove('expanded');

         const isGreaterThan70vh = parseInt(child.scrollHeight) > 70 * window.innerHeight / 100;
         const scrollDuration = isGreaterThan70vh ? 3000 : 800; 

         // 부모 요소가 화면에 보이도록 커스터마이즈한 스크롤
        smoothScroll(parent, scrollDuration); // 설정한 지속 시간으로 스크롤
        }

        else{
          child.style.transition = 'max-height 1s ease'; 
          child.style.maxHeight = "0px";
          child.classList.remove('expanded');

         const isGreaterThan100vh = parseInt(child.scrollHeight) > 100 * window.innerHeight / 100;
         const scrollDuration = isGreaterThan100vh ? 4000 : 800; 

         // 부모 요소가 화면에 보이도록 커스터마이즈한 스크롤
        smoothScroll(parent, scrollDuration); // 설정한 지속 시간으로 스크롤
        }
        }
    });
  }
});


function smoothScroll(target, duration) {
  const start = window.scrollY;
  const end = target.getBoundingClientRect().top + start;
  const distance = end - start;
  let startTime = null;

  function animation(currentTime) {
    if (startTime === null) startTime = currentTime;
    const timeElapsed = currentTime - startTime;
    const progress = Math.min(timeElapsed / duration, 1); // 최대 1로 제한
    const ease = easeInOutQuad(progress); // Ease 함수를 사용하여 부드러운 애니메이션 적용

    window.scrollTo(0, start + distance * ease); // 스크롤 위치 설정

    if (timeElapsed < duration) requestAnimationFrame(animation); // 지속
  }

  function easeInOutQuad(t) {
    return t < 0.5 ? 2 * t * t : -1 + (4 - 2 * t) * t; // Ease-in-out 함수
  }

  requestAnimationFrame(animation); // 애니메이션 시작
}