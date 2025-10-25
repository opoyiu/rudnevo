function handleImageErrors() {
    const images = document.querySelectorAll('.img_floor');
    images.forEach(img => {
        img.onerror = function () {
            console.warn(`Failed to load image: ${this.src}`);
            this.src = 'https://via.placeholder.com/759x327'; // Fallback image
        };
    });
}

function hideAllFloors(floors, transitionDuration = 400) {
    floors.forEach((floor, index) => {
        const description = floor.querySelector('.discription_floor_container');
        const image = floor.querySelector('.floor_image_container');
        if (description && image) {
            description.classList.remove('fade-in');
            image.classList.remove('fade-in');
            description.classList.add('fade-out');
            image.classList.add('fade-out');
        }
    });
}

function initFloorSwitching() {
    const buttons = document.querySelectorAll('.third_button');
    const floors = document.querySelectorAll('.floor[data-floor-id]');
    const mainContainer = document.getElementById('infrastructureMain');

    // Показываем главный контейнер по умолчанию
    if (mainContainer) {
        mainContainer.classList.remove('hidden');
    }
    
    // Скрываем все этажи по умолчанию
    floors.forEach((floor, idx) => {
        floor.classList.remove('active');
        floor.classList.add('hidden');
    });
    
    // Сброс всех кнопок
    buttons.forEach((btn, idx) => btn.classList.remove('third_button_green'));
    
    // Очищаем localStorage при загрузке, чтобы всегда показывать главный контейнер
    localStorage.removeItem('selectedFloor');

    // Для хранения активного кабинета на каждом этаже
    const activeCabinetByFloor = {};

    buttons.forEach((button, idx) => {
        button.addEventListener('click', function (e) {
            e.preventDefault();
            
            // Найти текущий видимый этаж
            const currentFloor = Array.from(floors).find(floor => floor.classList.contains('active'));
            const floorValue = button.getAttribute('data-floor');
            const floorIndex = parseInt(floorValue, 10) - 1;
            const nextFloor = floors[floorIndex];
            
            if (currentFloor === nextFloor) return;
            
            // Сброс кнопок
            buttons.forEach(btn => btn.classList.remove('third_button_green'));
            button.classList.add('third_button_green');
            
            // Сначала скрываем главный контейнер с анимацией
            if (mainContainer) {
                mainContainer.classList.add('hidden');
            }
            
            // Скрываем текущий этаж (если есть)
            if (currentFloor) {
                currentFloor.classList.remove('active');
                currentFloor.classList.add('hidden');
            }
            
            // Через 400мс (время исчезновения главного контейнера) показываем новый этаж
            setTimeout(() => {
                if (nextFloor) {
                    nextFloor.classList.remove('hidden');
                    nextFloor.classList.add('active');
                    nextFloor.style.display = 'block';
                    nextFloor.style.visibility = 'visible';
                    
                    localStorage.setItem('selectedFloor', floorValue);
                    const floorText = nextFloor.querySelector('.Floor_Text');
                    if (floorText) {
                        floorText.innerHTML = '';
                    }
                    activeCabinetByFloor[floorIndex] = null;
                }
            }, 200); // 200мс = время transition исчезновения главного контейнера
        });
    });

    // Функция для возврата к главному контейнеру
    function showMainContainer() {
        // Сначала скрываем все этажи
        floors.forEach((floor, idx) => {
            floor.classList.remove('active');
            floor.classList.add('hidden');
        });
        
        // Через 200мс (время исчезновения этажей) показываем главный контейнер
        setTimeout(() => {
            if (mainContainer) {
                mainContainer.classList.remove('hidden');
            }
        }, 350);
        
        // Сброс всех кнопок
        buttons.forEach(btn => btn.classList.remove('third_button_green'));
        
        // Очищаем localStorage
        localStorage.removeItem('selectedFloor');
    }
    
    // Добавляем обработчик для кнопки "Назад" (если она будет добавлена)
    document.addEventListener('click', function(e) {
        if (e.target.classList.contains('back-to-main') || e.target.closest('.back-to-main')) {
            showMainContainer();
            
            // Сбрасываем активное состояние кнопок Etaw
            const etawButtons = document.querySelectorAll('.Etaw');
            etawButtons.forEach(btn => btn.classList.remove('active'));
        }
    });
    
    // Затемнение фона и всех кабинетов кроме наведённого ТОЛЬКО внутри текущего этажа
    document.querySelectorAll('.COB1-1, .COB1-2, .COB1-3, .COB1-4, .COB2-1, .COB2-2, .COB2-3, .COB2-4, .COB2-5, .COB2-6, .COB3-1, .COB3-2, .COB3-3, .COB3-4, .COB3-5, .COB3-6, .COB3-7, .COB3-8, .COB4-1, .COB4-2, .COB4-3, .COB4-4, .COB5-1, .COB5-2, .COB5-3, .COB5-4').forEach(function (cabinet) {
        cabinet.addEventListener('mouseenter', function () {
            const floorImage = cabinet.closest('.Floor_Image');
            if (!floorImage) return;
            const slide = floorImage.querySelector('img[class^="Slide"]');
            if (slide) slide.style.filter = 'brightness(0.5)';
            floorImage.querySelectorAll('img[class^="COB"]').forEach(function (otherCabinet) {
                if (otherCabinet !== cabinet) {
                    otherCabinet.style.filter = 'brightness(0.5)';
                } else {
                    otherCabinet.style.filter = '';
                }
            });
        });
        cabinet.addEventListener('mouseleave', function () {
            const floorImage = cabinet.closest('.Floor_Image');
            if (!floorImage) return;
            const slide = floorImage.querySelector('img[class^="Slide"]');
            if (slide) slide.style.filter = '';
            floorImage.querySelectorAll('img[class^="COB"]').forEach(function (otherCabinet) {
                otherCabinet.style.filter = '';
            });
        });
        // Клик по кабинету — показать контент и заменить последнюю цифру в h1
        cabinet.addEventListener('click', function () {
            const floorImage = cabinet.closest('.Floor_Image');
            if (!floorImage) return;
            const floor = floorImage.closest('.floor');
            if (!floor) return;
            const floorText = floor.querySelector('.Floor_Text');
            if (!floorText) return;
            // Найти контент для кабинета
            const cabinetClass = Array.from(cabinet.classList).find(cls => cls.startsWith('COB'));
            const content = floor.querySelector('.cabinet-content[data-cabinet="' + cabinetClass + '"]');
            const floorIndex = Array.from(floors).indexOf(floor);
            if (activeCabinetByFloor[floorIndex] === cabinetClass) {
                return;
            }
            // --- Добавлено: плавное исчезание и появление ---
            floorText.classList.add('fade-out');
            setTimeout(() => {
                if (content) {
                    floorText.innerHTML = content.innerHTML;

                    activeCabinetByFloor[floorIndex] = cabinetClass;
                } else {
                    floorText.innerHTML = '';
                    activeCabinetByFloor[floorIndex] = null;
                }
                floorText.classList.remove('fade-out');
            }, 300); // 300мс = время transition в CSS
            // --- Конец добавленного ---
        });
    });
}

function initEtawButtons() {
    const etawButtons = document.querySelectorAll('.Etaw');
    const floors = document.querySelectorAll('.floor[data-floor-id]');
    const mainContainer = document.getElementById('infrastructureMain');
    const buttons = document.querySelectorAll('.third_button'); // если появятся старые кнопки

    etawButtons.forEach((btn) => {
        btn.addEventListener('click', function () {
            // Получаем номер этажа из текста кнопки
            const floorNum = btn.textContent.trim();
            // Находим нужный этаж
            const floor = Array.from(floors).find(f => f.getAttribute('data-floor') === floorNum);
            if (!floor) return;

            // Найти текущий видимый этаж
            const currentFloor = Array.from(floors).find(f => f.classList.contains('active'));
            
            // Сброс всех кнопок Etaw
            etawButtons.forEach(etawBtn => etawBtn.classList.remove('active'));
            btn.classList.add('active');

            // Сначала скрываем главный контейнер с анимацией
            if (mainContainer) {
                mainContainer.classList.add('hidden');
            }
            
            // Скрываем текущий этаж (если есть)
            if (currentFloor) {
                currentFloor.classList.remove('active');
                currentFloor.classList.add('hidden');
            }

            // Через 200мс (время исчезновения главного контейнера) показываем новый этаж
            setTimeout(() => {
                // Скрываем все этажи
                floors.forEach(f => {
                    f.classList.remove('active');
                    f.classList.add('hidden');
                });
                
                // Показываем нужный этаж с анимацией
                floor.classList.remove('hidden');
                floor.classList.add('active');
                floor.style.display = 'block';
                floor.style.visibility = 'visible';
            }, 50); // 200мс = время transition исчезновения главного контейнера
        });
    });
}

function initEtawHoverImages() {
    const etawButtons = document.querySelectorAll('.Etaw');
    const images = [
        document.querySelector('.infrastructure-main-image .PD-1'),
        document.querySelector('.infrastructure-main-image .PD-2'),
        document.querySelector('.infrastructure-main-image .PD-3'),
        document.querySelector('.infrastructure-main-image .PD-4'),
        document.querySelector('.infrastructure-main-image .PD-5')
    ];

    etawButtons.forEach((btn, idx) => {
        btn.addEventListener('mouseenter', () => {
            images.forEach((img, i) => {
                if (4 - idx === i) {
                    img.style.opacity = '0.6'; // Показываем нужную картинку
                } else {
                    img.style.opacity = '0'; // Скрываем остальные
                }
            });
        });
        btn.addEventListener('mouseleave', () => {
            images.forEach(img => {
                img.style.opacity = '0'; // Скрываем все картинки
            });
        });
    });
}

if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => {
        console.log('DOM loaded, initializing');
        handleImageErrors();
        initFloorSwitching();
        initEtawButtons(); // добавляем инициализацию новых кнопок
        initEtawHoverImages();
    });
} else {
    console.log('DOM already loaded, initializing');
    handleImageErrors();
    initFloorSwitching();
    initEtawButtons(); // добавляем инициализацию новых кнопок
    initEtawHoverImages();
}