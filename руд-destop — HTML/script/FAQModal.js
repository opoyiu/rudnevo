function showContactModal() {
    const modal = document.getElementById('contactModal');
    modal.style.display = 'flex';
    document.getElementById('inputForm').style.display = 'block';
    document.getElementById('confirmationMessage').style.display = 'none';
    setTimeout(() => {
        modal.classList.add('active');
    }, 10);
    resetValidationErrors();
}

function hideContactModal() {
    const modal = document.getElementById('contactModal');
    modal.classList.remove('active');
    setTimeout(() => {
        modal.style.display = 'none';
    }, 300);
    resetValidationErrors();
}

function resetValidationErrors() {
    document.getElementById('nameValidationError').style.display = 'none';
    document.getElementById('emailValidationError').style.display = 'none';
    document.getElementById('questionValidationError').style.display = 'none';
}

function checkFormValidity() {
    let isValid = true;
    resetValidationErrors();

    // Валидация имени
    const name = document.getElementById('userName').value.trim();
    const nameRegex = /^[a-zA-Zа-яА-Я\s]{2,}$/;
    if (!nameRegex.test(name)) {
        document.getElementById('nameValidationError').style.display = 'block';
        isValid = false;
    }

    // Валидация email
    const email = document.getElementById('userEmail').value.trim();
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
        document.getElementById('emailValidationError').style.display = 'block';
        isValid = false;
    }

    // Валидация вопроса
    const question = document.getElementById('userQuestion').value.trim();
    if (question.length < 10) {
        document.getElementById('questionValidationError').style.display = 'block';
        isValid = false;
    }

    return isValid;
}

function sendForm() {
    if (checkFormValidity()) {
        const name = document.getElementById('userName').value;
        const email = document.getElementById('userEmail').value;
        const question = document.getElementById('userQuestion').value;
        document.getElementById('inputForm').style.display = 'none';
        const confirmationMessage = document.getElementById('confirmationMessage');
        confirmationMessage.style.display = 'block';
        setTimeout(() => {
            confirmationMessage.classList.add('active');
        }, 10);
        document.getElementById('userName').value = '';
        document.getElementById('userEmail').value = '';
        document.getElementById('userQuestion').value = '';
    }
}

// Закрытие модального окна при клике вне формы
window.onclick = function (event) {
    const modal = document.getElementById('contactModal');
    if (event.target === modal) {
        hideContactModal();
    }
}