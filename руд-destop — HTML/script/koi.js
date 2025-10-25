// Листающиеся недели
const weeks = [
    { start: { day: 16, month: 'Июня' }, end: { day: 21, month: 'Июня' } },
    { start: { day: 23, month: 'Июня' }, end: { day: 28, month: 'Июня' } },
    { start: { day: 30, month: 'Июня' }, end: { day: 5, month: 'Июля' } }
];
let currentWeek = 1;
const weekStartDay = document.getElementById('weekStartDay');
const weekStartMonth = document.getElementById('weekStartMonth');
const weekEndDay = document.getElementById('weekEndDay');
const weekEndMonth = document.getElementById('weekEndMonth');
const weekPrev = document.getElementById('weekPrev');
const weekNext = document.getElementById('weekNext');
function showSchedulePlaceholder(show) {
    const placeholder = document.getElementById('noSchedulePlaceholder');
    const schedule = document.querySelector('.schedule-wrapper');
    
    if (show) {
        // Сначала скрываем расписание с анимацией
        schedule.classList.add('fade-out');
        setTimeout(() => {
            schedule.style.display = 'none';
            placeholder.innerHTML = `<div class="no-schedule-placeholder-card">
                <svg fill='none' viewBox='0 0 64 64'><circle cx='32' cy='32' r='32' fill='#99CF63'/><path d='M32 18v16' stroke='#fff' stroke-width='4' stroke-linecap='round'/><circle cx='32' cy='44' r='2.5' fill='#fff'/></svg>
                Расписание отсутствует на эту неделю
            </div>`;
            placeholder.style.display = '';
            // Показываем placeholder с анимацией
            setTimeout(() => {
                placeholder.classList.add('fade-in');
            }, 10);
        }, 300);
    } else {
        // Скрываем placeholder с анимацией
        placeholder.classList.remove('fade-in');
        placeholder.classList.add('fade-out');
        setTimeout(() => {
            placeholder.style.display = 'none';
            placeholder.classList.remove('fade-out');
            schedule.style.display = '';
            // Показываем расписание с анимацией
            setTimeout(() => {
                schedule.classList.remove('fade-out');
                schedule.classList.add('fade-in');
            }, 10);
        }, 300);
    }
}
function renderWeek() {
    // Анимация исчезновения для всех элементов даты
    const allDateElements = [weekStartDay, weekStartMonth, weekEndDay, weekEndMonth];
    allDateElements.forEach(element => {
        element.classList.remove('fade-in');
        element.classList.add('fade-out');
    });
    
    setTimeout(() => {
        // Обновляем содержимое
        weekStartDay.textContent = weeks[currentWeek].start.day;
        weekStartMonth.textContent = weeks[currentWeek].start.month;
        weekEndDay.textContent = weeks[currentWeek].end.day;
        weekEndMonth.textContent = weeks[currentWeek].end.month;
        
        // Обновляем состояние кнопок
        weekPrev.disabled = currentWeek === 0;
        weekNext.disabled = currentWeek === weeks.length - 1;
        
        // Анимация появления для всех элементов даты
        setTimeout(() => {
            allDateElements.forEach(element => {
                element.classList.remove('fade-out');
                element.classList.add('fade-in');
            });
        }, 10);
        
        // Инициализируем анимацию для расписания при загрузке
        const schedule = document.querySelector('.schedule-wrapper');
        const placeholder = document.getElementById('noSchedulePlaceholder');
        
        if (currentWeek === 0 || currentWeek === weeks.length - 1) {
            // Показываем placeholder с анимацией
            schedule.style.display = 'none';
            placeholder.style.display = '';
            setTimeout(() => {
                placeholder.classList.add('fade-in');
            }, 10);
        } else {
            // Показываем расписание с анимацией
            placeholder.style.display = 'none';
            schedule.style.display = '';
            setTimeout(() => {
                schedule.classList.add('fade-in');
            }, 10);
        }
    }, 300);
}
weekPrev.addEventListener('click', () => {
    if (currentWeek > 0) {
        currentWeek--;
        renderWeek();
        showSchedulePlaceholder(currentWeek === 0 || currentWeek === weeks.length - 1);
    }
});
weekNext.addEventListener('click', () => {
    if (currentWeek < weeks.length - 1) {
        currentWeek++;
        renderWeek();
        showSchedulePlaceholder(currentWeek === 0 || currentWeek === weeks.length - 1);
    }
});
renderWeek();

// Переключение расписания между колледжами для текущей недели
const collegeCards = document.querySelectorAll('.Kol-card');
const allSections = document.querySelectorAll('.schedule-wrapper .section, .schedule-wrapper .section-header');
const collegeMap = {
    'МГОК': ['ТПК-223', 'ТПК-001', 'АТ-322', 'БАС-124'],
    'КАИТ №20': [],
    'ПК им. Годовикова': ['ПДМ-14', 'МРП-11']
};
function setActiveCollege(card) {
    collegeCards.forEach(c => c.classList.remove('active-college'));
    card.classList.add('active-college');
}
function showCollegeSchedule(college) {
    const scheduleWrapper = document.querySelector('.schedule-wrapper');
    
    // Добавляем анимацию исчезновения
    scheduleWrapper.classList.remove('fade-in');
    scheduleWrapper.classList.add('fade-out');
    
    setTimeout(() => {
        // Показываем только секции, относящиеся к выбранному колледжу
        let hasAny = false;
        allSections.forEach(section => {
            if (section.classList.contains('section-header')) {
                section.style.display = '';
                return;
            }
            const badge = section.querySelector('.badge');
            if (!badge) {
                section.style.display = 'none';
                return;
            }
            const group = badge.textContent.trim();
            if (collegeMap[college] && collegeMap[college].includes(group)) {
                section.style.display = '';
                hasAny = true;
            } else {
                section.style.display = 'none';
            }
        });
        
        // Если нет ни одной секции — показываем заглушку
        let noMsg = document.getElementById('no-college-schedule');
        if (!hasAny) {
            if (!noMsg) {
                noMsg = document.createElement('div');
                noMsg.id = 'no-college-schedule';
                noMsg.style.cssText = 'text-align:center;padding:60px 0 60px 0;font-size:1.3em;color:#7ca86c;font-weight:600;';
                noMsg.textContent = 'Расписание для выбранного колледжа отсутствует';
                document.querySelector('.schedule-wrapper').appendChild(noMsg);
            } else {
                noMsg.style.display = '';
            }
        } else if (noMsg) {
            noMsg.style.display = 'none';
        }
        
        // Добавляем анимацию появления
        setTimeout(() => {
            scheduleWrapper.classList.remove('fade-out');
            scheduleWrapper.classList.add('fade-in');
        }, 10);
    }, 300);
}
collegeCards.forEach(card => {
    card.addEventListener('click', function() {
        const college = card.getAttribute('data-college');
        setActiveCollege(card);
        showCollegeSchedule(college);
    });
});


// Горизонтальная прокрутка колесиком мыши для .Kol-slide
document.addEventListener('DOMContentLoaded', function() {
    const kolSlide = document.querySelector('.Kol-slide');
    
    if (kolSlide) {
        kolSlide.addEventListener('wheel', function(e) {
            e.preventDefault(); // Предотвращаем вертикальную прокрутку
            
            // Скорость прокрутки (можно настроить)
            const scrollSpeed = 125;
            
            // Определяем направление прокрутки
            if (e.deltaY > 0) {
                // Прокрутка вниз - двигаемся вправо
                kolSlide.scrollLeft += scrollSpeed;
            } else {
                // Прокрутка вверх - двигаемся влево
                kolSlide.scrollLeft -= scrollSpeed;
            }
        });
    }
    
    // Инициализация анимации для элементов даты при загрузке
    setTimeout(() => {
        const allDateElements = [weekStartDay, weekStartMonth, weekEndDay, weekEndMonth];
        allDateElements.forEach(element => {
            element.classList.add('fade-in');
        });
    }, 100);
});