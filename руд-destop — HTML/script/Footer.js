// Модальное окно с телефоном
document.addEventListener('DOMContentLoaded', function() {
    // Tooltip для телефона
    const showPhoneModal = document.getElementById('show-phone-modal');
    const phoneModal = document.getElementById('phoneModal');
    const closePhoneModal = document.getElementById('closePhoneModal');

    function hidePhoneModal() {
        phoneModal.classList.remove('visible');
    }

    if (showPhoneModal && phoneModal && closePhoneModal) {
        showPhoneModal.addEventListener('click', function(e) {
            phoneModal.classList.add('visible');
        });
        closePhoneModal.addEventListener('click', hidePhoneModal);
        document.addEventListener('mousedown', function(e) {
            if (phoneModal.classList.contains('visible') && !phoneModal.contains(e.target) && e.target !== showPhoneModal) {
                hidePhoneModal();
            }
        });
        window.addEventListener('scroll', hidePhoneModal);
        window.addEventListener('resize', hidePhoneModal);
    }

    // Tooltip для email
    const filledIcon = document.querySelector(".K > img[src='public/Footer/filled.svg']");
    const emailModal = document.getElementById('emailModal');
    const closeEmailModal = document.getElementById('closeEmailModal');
    function hideEmailModal() {
        emailModal.classList.remove('visible');
    }
    if (filledIcon && emailModal && closeEmailModal) {
        filledIcon.parentElement.addEventListener('click', function(e) {
            emailModal.classList.add('visible');
        });
        closeEmailModal.addEventListener('click', hideEmailModal);
        document.addEventListener('mousedown', function(e) {
            if (emailModal.classList.contains('visible') && !emailModal.contains(e.target) && e.target !== filledIcon.parentElement) {
                hideEmailModal();
            }
        });
        window.addEventListener('scroll', hideEmailModal);
        window.addEventListener('resize', hideEmailModal);
    }
});