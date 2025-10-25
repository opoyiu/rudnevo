document.addEventListener('DOMContentLoaded', function () {
    const blocks = Array.from(document.querySelectorAll('.quote-block'));
    let current = 0;
    let isAnimating = false; // Flag to track ongoing animation
    let cancelAnimation = false; // Flag to cancel typing animation

    // Store original text in data-fulltext
    blocks.forEach(block => {
        const p = block.querySelector('.flover p');
        if (p && !p.dataset.fulltext) {
            p.dataset.fulltext = p.textContent;
        }
    });

    // Update navigation text
    function updateNavText() {
        blocks.forEach((block, idx) => {
            const navText = block.querySelector('.nav-text span');
            if (navText) {
                navText.textContent = (idx + 1).toString().padStart(2, '0');
            }
        });
    }

    // Fade out animation
    function fadeOutText(element) {
        return new Promise(resolve => {
            element.classList.add('fade-out');
            setTimeout(() => {
                element.classList.remove('fade-out');
                element.textContent = '';
                resolve();
            }, 200);
        });
    }

    // Type text animation with cancellation
    async function typeText(element, text, speed = 5) {
        cancelAnimation = false; // Reset cancellation flag
        const words = text.split(/(<br\s*\/?>|\s+)/); // Split by words and preserve <br>
        let currentText = '';
        for (let word of words) {
            if (cancelAnimation) break; // Exit if animation is cancelled
            if (word.match(/<br\s*\/?>/)) {
                currentText += word;
                element.innerHTML = currentText;
            } else {
                for (let i = 0; i <= word.length; i++) {
                    if (cancelAnimation) break; // Exit if animation is cancelled
                    element.innerHTML = currentText + word.slice(0, i);
                    await new Promise(r => setTimeout(r, speed));
                }
                currentText += word;
            }
            if (cancelAnimation) break; // Exit if animation is cancelled
            await new Promise(r => setTimeout(r, 10)); // Pause between words
        }
        if (!cancelAnimation) {
            element.innerHTML = text; // Ensure final text is set correctly
        }
    }

    // Show block with animation
    async function showBlockAnimated(idx, prevIdx) {
        if (isAnimating) {
            cancelAnimation = true; // Cancel any ongoing typing animation
            await new Promise(r => setTimeout(r, 50)); // Brief delay to ensure cancellation
        }
        isAnimating = true;

        // Анимация исчезновения для geng-img-container
        const prevGengContainer = blocks[prevIdx]?.querySelector('.geng-img-container');
        if (prevGengContainer) {
            prevGengContainer.classList.remove('fade-in');
            prevGengContainer.classList.add('fade-out');
        }

        if (typeof prevIdx === 'number' && blocks[prevIdx]) {
            const prevP = blocks[prevIdx].querySelector('.flover p');
            if (prevP) await fadeOutText(prevP);
            blocks[prevIdx].classList.add('hidden');
        }

        blocks[idx].classList.remove('hidden');
        
        // Подготавливаем новый geng-img-container для анимации
        const newGengContainer = blocks[idx].querySelector('.geng-img-container');
        if (newGengContainer) {
            // Убеждаемся, что контейнер находится в правильном начальном состоянии
            newGengContainer.classList.remove('fade-in');
            newGengContainer.classList.add('fade-out');
            
            // Анимация появления для geng-img-container
            setTimeout(() => {
                newGengContainer.classList.remove('fade-out');
                newGengContainer.classList.add('fade-in');
            }, 500); // Небольшая задержка для плавности
        }
        
        const newP = blocks[idx].querySelector('.flover p');
        if (newP) {
            const fullText = newP.dataset.fulltext || newP.textContent;
            newP.textContent = '';
            await typeText(newP, fullText, 5);
        }

        isAnimating = false;
    }

    // Initialize navigation text
    updateNavText();

    // Add event listeners for navigation buttons
    blocks.forEach((block, idx) => {
        const leftBtn = block.querySelector('.nav-button.left');
        const rightBtn = block.querySelector('.nav-button.right');

        leftBtn.addEventListener('click', async function () {
            const prev = current;
            current = (current - 1 + blocks.length) % blocks.length;
            await showBlockAnimated(current, prev);
        });

        rightBtn.addEventListener('click', async function () {
            const prev = current;
            current = (current + 1) % blocks.length;
            await showBlockAnimated(current, prev);
        });

        // Hover effects for buttons
        leftBtn.addEventListener('mouseenter', function () {
            this.querySelector('img').src = 'public/indexImg/Quote/bel-left.svg';
        });
        leftBtn.addEventListener('mouseleave', function () {
            this.querySelector('img').src = 'public/indexImg/Quote/arrow-right.svg';
        });

        rightBtn.addEventListener('mouseenter', function () {
            this.querySelector('img').src = 'public/indexImg/Quote/arrow-left.svg';
        });
        rightBtn.addEventListener('mouseleave', function () {
            this.querySelector('img').src = 'public/indexImg/Quote/bel.svg';
        });
    });

    // Show first block
    blocks.forEach((b, i) => b.classList.toggle('hidden', i !== current));
    
    // Инициализация анимации для всех geng-img-container
    blocks.forEach((block, i) => {
        const gengContainer = block.querySelector('.geng-img-container');
        if (gengContainer) {
            if (i === current) {
                // Для активного блока - показываем с анимацией
                gengContainer.classList.add('fade-out'); // Начинаем с fade-out
                setTimeout(() => {
                    gengContainer.classList.remove('fade-out');
                    gengContainer.classList.add('fade-in');
                }, 100);
            } else {
                // Для неактивных блоков - скрываем
                gengContainer.classList.remove('fade-in');
                gengContainer.classList.add('fade-out');
            }
        }
    });
});