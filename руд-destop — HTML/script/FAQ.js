document.addEventListener('DOMContentLoaded', function () {
    const accordionItems = document.querySelectorAll('.accordion-item');

    accordionItems.forEach(item => {
        const header = item.querySelector('.accordion-header');
        const content = item.querySelector('.accordion-content');
        const icon = item.querySelector('.accordion-icon img');

        header.addEventListener('click', () => {
            const isActive = item.classList.contains('active');

            // Close all other accordion items
            accordionItems.forEach(otherItem => {
                if (otherItem !== item && otherItem.classList.contains('active')) {
                    otherItem.classList.remove('active');
                    const otherContent = otherItem.querySelector('.accordion-content');
                    const otherIcon = otherItem.querySelector('.accordion-icon img');
                    otherContent.style.maxHeight = '0';
                    otherContent.style.opacity = '0';
                    if (otherIcon) {
                        otherIcon.src = 'public/indexImg/FAQ/plus.svg';
                    }
                }
            });

            // Toggle the clicked item
            item.classList.toggle('active');
            if (!isActive) {
                content.style.maxHeight = content.scrollHeight + 'px';
                content.style.opacity = '1';
                
                if (icon) {
                    icon.src = 'public/indexImg/FAQ/Min.svg';
                }
            } else {
                content.style.maxHeight = '0';
                content.style.opacity = '0';
                if (icon) {
                    icon.src = 'public/indexImg/FAQ/plus.svg';
                }
            }
        });
    });

    // Set initial state for active item
    const activeItem = document.querySelector('.accordion-item.active');
    if (activeItem) {
        const activeContent = activeItem.querySelector('.accordion-content');
        activeContent.style.maxHeight = activeContent.scrollHeight + 'px';
        activeContent.style.opacity = '1';
    }
});