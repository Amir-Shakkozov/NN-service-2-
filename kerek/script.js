// Инициализация библиотеки AOS (Animate On Scroll)
document.addEventListener('DOMContentLoaded', function() {
    AOS.init({
        duration: 1000, // Длительность анимации
        once: true,     // Анимация срабатывает только один раз при скролле
        offset: 100     // Смещение относительно элемента при начале анимации
    });

    // Эффект изменения прозрачности хедера при скролле
    const header = document.querySelector('header');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.style.background = 'rgba(0, 0, 0, 0.9)';
            header.style.padding = '15px 5%';
        } else {
            header.style.background = 'transparent';
            header.style.padding = '30px 5%';
        }
    });
});