document.addEventListener('DOMContentLoaded', () => {
  const cards = document.querySelectorAll('.card-conten');
  let currentCardIndex = 0;

  // Показываем первую карточку при загрузке
  cards[currentCardIndex].classList.add('active');

  // Функция для смены карточки
  function changeCard(direction) {
    const currentCard = cards[currentCardIndex];
    let nextCardIndex;

    if (direction === 'up') {
      nextCardIndex = (currentCardIndex - 1 + cards.length) % cards.length;
      currentCard.classList.add('fade-out-up');
    } else {
      nextCardIndex = (currentCardIndex + 1) % cards.length;
      currentCard.classList.add('fade-out-down');
    }

    // Подготавливаем следующую карточку
    const nextCard = cards[nextCardIndex];
    nextCard.classList.add('fade-in');
    nextCard.classList.add('active');

    // Удаляем классы после завершения анимации
    setTimeout(() => {
      currentCard.classList.remove('active', 'fade-out-up', 'fade-out-down');
      nextCard.classList.remove('fade-in');
      currentCardIndex = nextCardIndex;
    }, 700); // Время соответствует длительности transition в CSS
  }

  // Обработчики кнопок
  document.querySelectorAll('.b-up').forEach(button => {
    button.addEventListener('click', () => changeCard('up'));
  });

  document.querySelectorAll('.b-down').forEach(button => {
    button.addEventListener('click', () => changeCard('down'));
  });
});