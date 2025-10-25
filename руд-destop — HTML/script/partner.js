// JavaScript для страницы партнеров
document.addEventListener('DOMContentLoaded', function() {
    
    // Анимация появления карточек при скролле
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);

    // Применяем анимацию к карточкам
    const partnerCards = document.querySelectorAll('.partner-card');
    partnerCards.forEach((card, index) => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(50px)';
        card.style.transition = `all 0.6s ease ${index * 0.1}s`;
        observer.observe(card);
    });

    // Эффект параллакса для фона (убрали, так как он влияет на transform)
    // let ticking = false;
    
    // function updateParallax() {
    //     const scrolled = window.pageYOffset;
    //     const parallax = document.querySelector('.partners-section');
    //     const rate = scrolled * -0.5;
        
    //     if (parallax) {
    //         parallax.style.transform = `translateY(${rate}px)`;
    //     }
        
    //     ticking = false;
    // }

    // function requestTick() {
    //     if (!ticking) {
    //         requestAnimationFrame(updateParallax);
    //         ticking = true;
    //     }
    // }

    // window.addEventListener('scroll', requestTick);

    // Анимация при наведении на карточки
    partnerCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-15px) scale(1.02)';
        });

        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
        });
    });

    // Эффект пульсации для кнопок
    const partnerLinks = document.querySelectorAll('.partner-link');
    partnerLinks.forEach(link => {
        link.addEventListener('mouseenter', function() {
            this.style.animation = 'pulse 0.6s ease-in-out';
        });

        link.addEventListener('animationend', function() {
            this.style.animation = '';
        });
    });

    // Добавляем CSS анимацию пульсации
    const style = document.createElement('style');
    style.textContent = `
        @keyframes pulse {
            0% { transform: scale(1); }
            50% { transform: scale(1.05); }
            100% { transform: scale(1); }
        }
        
        .partner-card {
            cursor: pointer;
        }
        
        .partner-link {
            cursor: pointer;
        }
    `;
    document.head.appendChild(style);

    // Эффект загрузки страницы
    window.addEventListener('load', function() {
        document.body.style.opacity = '0';
        document.body.style.transition = 'opacity 0.5s ease';
        
        setTimeout(() => {
            document.body.style.opacity = '1';
        }, 100);
    });

    // Анимация заголовка
    const title = document.querySelector('.partners-section h1');
    if (title) {
        title.style.opacity = '0';
        title.style.transform = 'translateY(-30px)';
        title.style.transition = 'all 0.8s ease';
        
        setTimeout(() => {
            title.style.opacity = '1';
            title.style.transform = 'translateY(0)';
        }, 300);
    }

    // Анимация описания
    const description = document.querySelector('.partners-description');
    if (description) {
        description.style.opacity = '0';
        description.style.transform = 'translateY(20px)';
        description.style.transition = 'all 0.8s ease 0.2s';
        
        setTimeout(() => {
            description.style.opacity = '1';
            description.style.transform = 'translateY(0)';
        }, 500);
    }

    // Эффект при клике на карточки
    partnerCards.forEach(card => {
        card.addEventListener('click', function(e) {
            if (e.target.tagName !== 'A') {
                // Создаем эффект волны
                const ripple = document.createElement('div');
                ripple.style.position = 'absolute';
                ripple.style.borderRadius = '50%';
                ripple.style.background = 'rgba(39, 174, 96, 0.3)';
                ripple.style.transform = 'scale(0)';
                ripple.style.animation = 'ripple 0.6s linear';
                ripple.style.left = (e.clientX - this.offsetLeft) + 'px';
                ripple.style.top = (e.clientY - this.offsetTop) + 'px';
                ripple.style.width = ripple.style.height = '20px';
                ripple.style.pointerEvents = 'none';
                
                this.appendChild(ripple);
                
                setTimeout(() => {
                    if (ripple.parentNode) {
                        ripple.parentNode.removeChild(ripple);
                    }
                }, 600);
            }
        });
    });

    // Добавляем CSS анимацию для эффекта волны
    const rippleStyle = document.createElement('style');
    rippleStyle.textContent = `
        @keyframes ripple {
            to {
                transform: scale(4);
                opacity: 0;
            }
        }
    `;
    document.head.appendChild(rippleStyle);

    // Плавная прокрутка для якорных ссылок
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });

    console.log('Partner page animations loaded successfully!');
});

// Функциональность пагинации
document.addEventListener('DOMContentLoaded', function() {
    const pages = [
        document.getElementById('partners-page-1'),
        document.getElementById('partners-page-2'),
        document.getElementById('partners-page-3')
    ];
    const pageBtns = document.querySelectorAll('.pagination-number');
    const prevBtn = document.querySelector('.pagination-btn');
    const nextBtn = document.querySelectorAll('.pagination-btn')[1]; // Второй элемент
    let currentPage = 0;

    function showPage(idx) {
        pages.forEach((page, i) => {
            if (page) page.style.display = (i === idx) ? '' : 'none';
        });
        pageBtns.forEach((btn, i) => {
            if (i === idx) {
                btn.classList.add('active');
            } else {
                btn.classList.remove('active');
            }
        });
        currentPage = idx;
        // Блокировка кнопок на краях
        if (prevBtn) prevBtn.disabled = (currentPage === 0);
        if (nextBtn) nextBtn.disabled = (currentPage === pages.length - 1);
    }

    pageBtns.forEach((btn, i) => {
        btn.addEventListener('click', function() {
            showPage(i);
        });
    });

    if (prevBtn) {
        prevBtn.addEventListener('click', function() {
            if (currentPage > 0) {
                showPage(currentPage - 1);
            }
        });
    }
    if (nextBtn) {
        nextBtn.addEventListener('click', function() {
            if (currentPage < pages.length - 1) {
                showPage(currentPage + 1);
            }
        });
    }

    // Инициализация: показать первую страницу
    showPage(0);
}); 