// Мобильное меню
const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
const navList = document.querySelector('.nav-list');

if (mobileMenuBtn && navList) {
    mobileMenuBtn.addEventListener('click', () => {
        navList.classList.toggle('active');
    });
}

// Закрытие меню при клике на ссылку
document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
        navList.classList.remove('active');
    });
});

// Плавная прокрутка
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        
        const targetId = this.getAttribute('href');
        if (targetId === '#') return;
        
        const targetElement = document.querySelector(targetId);
        if (targetElement) {
            window.scrollTo({
                top: targetElement.offsetTop - 80,
                behavior: 'smooth'
            });
        }
    });
});

// Обновление активной ссылки при прокрутке
window.addEventListener('scroll', () => {
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-link');
    
    let current = '';
    
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        
        if (scrollY >= (sectionTop - 100)) {
            current = section.getAttribute('id');
        }
    });
    
    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${current}` || 
            link.getAttribute('href').includes(current)) {
            link.classList.add('active');
        }
    });
});

// Функция для копирования ссылки
function copyLink() {
    const link = window.location.href;
    navigator.clipboard.writeText(link)
        .then(() => alert('Ссылка скопирована!'))
        .catch(err => console.log('Ошибка:', err));
}

// Подтверждение скачивания
document.querySelectorAll('a[href*="yandex"], a[href*="download"]').forEach(link => {
    link.addEventListener('click', function(e) {
        if (!confirm('Начать скачивание клиента?')) {
            e.preventDefault();
        }
    });
});

// Анимация при прокрутке
const observer = new IntersectionObserver(entries)