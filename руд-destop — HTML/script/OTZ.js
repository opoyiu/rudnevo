window.addEventListener('DOMContentLoaded', () => {
    const cards = document.querySelectorAll('.testimonial-card');
    let maxHeight = 0;
    cards.forEach(card => {
      card.style.minHeight = 'unset';
      maxHeight = Math.max(maxHeight, card.offsetHeight);
    });
    cards.forEach(card => {
      card.style.minHeight = maxHeight + 'px';
    });
  });