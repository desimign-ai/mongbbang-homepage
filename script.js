// 모바일 메뉴 열고 닫기
const menuToggle = document.querySelector('.menu-toggle');
const mainNav = document.querySelector('.main-nav');

if (menuToggle && mainNav) {
  menuToggle.addEventListener('click', () => {
    const isOpen = mainNav.classList.toggle('show');
    menuToggle.setAttribute('aria-expanded', String(isOpen));
  });

  // 메뉴 링크 클릭 시 자동 닫힘(모바일 편의)
  mainNav.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      mainNav.classList.remove('show');
      menuToggle.setAttribute('aria-expanded', 'false');
    });
  });
}

// 푸터 연도 자동 업데이트
const yearEl = document.getElementById('year');
if (yearEl) {
  yearEl.textContent = new Date().getFullYear();
}
