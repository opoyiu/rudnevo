document.querySelector('.button').addEventListener('click', function() {
  const overlay = document.getElementById('overlay');
  const popup = document.getElementById('popup');
  const sidebar = document.querySelector('.sidebar');
  const isActive = popup.classList.contains('active');

  if (isActive) {
    overlay.classList.remove('active');
    popup.classList.remove('active');
    sidebar.classList.remove('active');
  } else {
    overlay.classList.add('active');
    popup.classList.add('active');
    sidebar.classList.add('active');
  }
});

document.getElementById('overlay').addEventListener('click', function() {
  const overlay = this;
  const popup = document.getElementById('popup');
  const sidebar = document.querySelector('.sidebar');
  
  overlay.classList.remove('active');
  popup.classList.remove('active');
  sidebar.classList.remove('active');
});



/*вопросы*/

document.querySelectorAll('.faq-item').forEach(item => {
  const question = item.querySelector('.faq-question');
  
  question.addEventListener('click', () => {
    item.classList.toggle('open');
  });
});


/*footer nav block*/
document.querySelectorAll('.footer-accordion').forEach(accordion => {
  accordion.querySelector('.footer-title').addEventListener('click', () => {
    accordion.classList.toggle('open');
    const list = accordion.querySelector('.footer-list');
    const icon = accordion.querySelector('.arrow-icon');

    if (accordion.classList.contains('open')) {
      list.style.display = 'flex';
      icon.src = './public/arrow-down.svg'; // ↓ после раскрытия
    } else {
      list.style.display = 'none';
      icon.src = './public/arrow-up.svg'; // → до раскрытия
    }
  });
});



