document.addEventListener('DOMContentLoaded', () => {
    // Открытие / закрытие мобильного меню
    const menuBtn = document.getElementById('mobile-menu-toggle');
    const mainNav = document.getElementById('main-nav');

    if (menuBtn && mainNav) {
        menuBtn.addEventListener('click', () => {
            menuBtn.classList.toggle('active');
            mainNav.classList.toggle('active');
        });
    }

    // Поддержка выпадающего списка "Город" на мобильных
    const dropdownToggle = document.querySelector('.dropdown-toggle');
    const dropdown = document.querySelector('.dropdown');

    if (dropdownToggle && dropdown) {
        dropdownToggle.addEventListener('click', (e) => {
            if (window.innerWidth <= 768) {
                e.preventDefault();
                dropdown.classList.toggle('active');
            }
        });
    }

    // Обработка кнопки "Узнать больше" для показа отзывов на мобильных
    const detailsBtns = document.querySelectorAll('.details-btn');
    detailsBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            const card = e.target.closest('.restaurant-card');
            if (card) {
                card.classList.toggle('show-reviews');
            }
        });
    });

    // Закрытие модального окна при клике на него (на мобильных)
    const reviewsModals = document.querySelectorAll('.reviews-modal');
    reviewsModals.forEach(modal => {
        modal.addEventListener('click', () => {
            const card = modal.closest('.restaurant-card');
            if (card) {
                card.classList.remove('show-reviews');
            }
        });
    });
});