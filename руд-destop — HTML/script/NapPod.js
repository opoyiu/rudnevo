document.addEventListener('DOMContentLoaded', function () {
  const cards = document.querySelectorAll('.direction-card');
  let openCard = null;
  let hoveredCard = null;

  cards.forEach((card, idx) => {
    card.addEventListener('mouseenter', () => {
      hoveredCard = idx;
      updateIcons();
    });
    card.addEventListener('mouseleave', () => {
      hoveredCard = null;
      updateIcons();
    });
    card.addEventListener('click', () => {
      openCard = openCard === idx ? null : idx;
      updateOpen();
    });
  });

  function updateIcons() {
    cards.forEach((card, idx) => {
      const icon = card.querySelector('.icon img');
      if (icon) {
        const hoverIcon = icon.dataset.hover;
        const defaultIcon = icon.dataset.default;
        if (hoverIcon && defaultIcon) {
          icon.src = hoveredCard === idx ? hoverIcon : defaultIcon;
        }
      }
    });
  }

  function updateOpen() {
    cards.forEach((card, idx) => {
      const openBlock = card.querySelector('.open-k');
      if (openBlock) {
        openBlock.classList.toggle('open', openCard === idx);
      }
    });
  }

  // Двойной клик 
  let card3 = document.querySelector('.direction-card.card-3');
  if (card3) {
    card3.style.cursor = 'pointer';
    let resetTimeout = null;
    card3.addEventListener('click', function () {
      if (card3.classList.contains('active')) {
        window.location.href = 'avtoproz.html';
      } else {
        card3.classList.add('active');
        if (resetTimeout) clearTimeout(resetTimeout);
        resetTimeout = setTimeout(() => {
          card3.classList.remove('active');
        }, 1500);
      }
    });
  }

  // Сброс активности при клике вне карточки
  document.addEventListener('click', function (e) {
    if (card3 && card3.classList.contains('active') && !card3.contains(e.target)) {
      card3.classList.remove('active');
    }
  });
});