function showFeedbackModal() {
  const modal = document.getElementById('feedbackModal');
  modal.style.display = 'flex';
  document.getElementById('feedbackForm').style.display = 'block';
  document.getElementById('successFeedbackMessage').style.display = 'none';
  setTimeout(() => {
    modal.classList.add('active');
  }, 10);
  resetFormErrors();
}

function hideFeedbackModal() {
  const modal = document.getElementById('feedbackModal');
  modal.classList.remove('active');
  setTimeout(() => {
    modal.style.display = 'none';
    document.getElementById('feedbackForm').style.display = 'none';
    document.getElementById('successFeedbackMessage').style.display = 'none';
    document.getElementById('feedbackForm').reset();
  }, 300);
  resetFormErrors();
}

function resetFormErrors() {
  document.getElementById('firstNameError').style.display = 'none';
  document.getElementById('lastNameError').style.display = 'none';
  document.getElementById('fieldError').style.display = 'none';
  document.getElementById('textError').style.display = 'none';
}

function validateFeedbackForm() {
  let isValid = true;
  resetFormErrors();

  // Валидация имени
  const firstName = document.getElementById('userFirstName').value.trim();
  const nameRegex = /^[a-zA-Zа-яА-Я\s]{2,}$/;
  if (!nameRegex.test(firstName)) {
    document.getElementById('firstNameError').style.display = 'block';
    isValid = false;
  }

  // Валидация фамилии
  const lastName = document.getElementById('userLastName').value.trim();
  if (!nameRegex.test(lastName)) {
    document.getElementById('lastNameError').style.display = 'block';
    isValid = false;
  }

  // Валидация направления обучения
  const field = document.getElementById('studyField').value.trim();
  if (field.length < 5) {
    document.getElementById('fieldError').style.display = 'block';
    isValid = false;
  }

  // Валидация текста отзыва
  const text = document.getElementById('reviewText').value.trim();
  if (text.length < 10) {
    document.getElementById('textError').style.display = 'block';
    isValid = false;
  }

  return isValid;
}

function processFeedbackSubmit() {
  if (validateFeedbackForm()) {
    const firstName = document.getElementById('userFirstName').value;
    const lastName = document.getElementById('userLastName').value;
    const field = document.getElementById('studyField').value;
    const text = document.getElementById('reviewText').value;
    document.getElementById('feedbackForm').style.display = 'none';
    const successMessage = document.getElementById('successFeedbackMessage');
    successMessage.style.display = 'block';
    setTimeout(() => {
      successMessage.classList.add('active');
    }, 10);
    document.getElementById('userFirstName').value = '';
    document.getElementById('userLastName').value = '';
    document.getElementById('studyField').value = '';
    document.getElementById('reviewText').value = '';
  }
}

// Initialize the page when DOM is loaded
document.addEventListener('DOMContentLoaded', function () {
  // Handle feedback form submission
  document.getElementById('feedbackForm').addEventListener('submit', function (event) {
    event.preventDefault();
    processFeedbackSubmit();
  });
});

// Close modal when clicking outside
window.onclick = function (event) {
  const modal = document.getElementById('feedbackModal');
  if (event.target === modal) {
    hideFeedbackModal();
  }
};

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