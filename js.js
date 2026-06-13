// Анимация мобильного меню (бургер)
const navSlide = () => {
    const burger = document.querySelector('.burger');
    const nav = document.querySelector('.nav-links');
    const navLinks = document.querySelectorAll('.nav-links li');

    burger.addEventListener('click', () => {
        // Открытие/закрытие меню
        nav.classList.toggle('nav-active');

        // Анимация ссылок (поочередное появление)
        navLinks.forEach((link, index) => {
            if (link.style.animation) {
                link.style.animation = '';
            } else {
                link.style.animation = `navLinkFade 0.5s ease forwards ${index / 7 + 0.3}s`;
            }
        });

        // Анимация самого бургера (превращение в крестик)
        burger.classList.toggle('toggle');
    });
}

navSlide();

// Добавим красивый эффект плавного появления элементов при скролле (Scroll Reveal)
const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
        if (entry.isIntersecting) {
            entry.target.classList.add('show');
        }
    });
}, { threshold: 0.1 });

// Элементы для анимации
const hiddenElements = document.querySelectorAll('.about-card, .project-card, .skills-category');
hiddenElements.forEach((el) => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(20px)';
    el.style.transition = 'all 0.6s ease-out';
    observer.observe(el);
});

// Хак для CSS, чтобы плавно проявлять элементы при скролле
document.addEventListener('scroll', () => {
    hiddenElements.forEach((el) => {
        if (el.getBoundingClientRect().top < window.innerHeight - 50) {
            el.style.opacity = '1';
            el.style.transform = 'translateY(0)';
        }
    });
});