'use strict';

import { clearModal } from './pets-slider-and-popup.js';

// Self-evaluation

// console.log(`Оценка работы - 100 баллов.
// Все пункты выполнены.

// --- --- --- --- ---

// Отзыв по пунктам ТЗ:
// Выполненные пункты:

// 1) Вёрстка страницы Main соответствует макету при ширине экрана 1280px: +14
// 2) Вёрстка страницы Main соответствует макету при ширине экрана 768px: +14
// 3) Вёрстка страницы Main соответствует макету при ширине экрана 320px: +14
// 4) Вёрстка страницы Pets соответствует макету при ширине экрана 1280px: +6
// 5) Вёрстка страницы Pets соответствует макету при ширине экрана 768px: +6
// 6) Вёрстка страницы Pets соответствует макету при ширине экрана 320px: +6
// 7) Ни на одном из разрешений до 320px включительно не появляется горизонтальная полоса прокрутки, справа от отдельных блоков не появляются белые поля. Весь контент страницы при этом сохраняется: не обрезается и не удаляется: +20
// 8) Верстка резиновая: при плавном изменении размера экрана от 1280px до 320px верстка подстраивается под этот размер, элементы верстки меняют свои размеры и расположение, не наезжают друг на друга, изображения могут менять размер, но сохраняют правильные пропорции: +8
// 9) При ширине экрана меньше 768px на обеих страницах меню в хедере скрывается, появляется иконка бургер-меню: +4
// Открытие меню при клике на иконку бургер-меню на текущем этапе не проверяется
// 10) Верстка обеих страниц валидная: для проверки валидности вёрстки используйте сервис https://validator.w3.org/ : +8
// `);

// Variables

const burgerIcon = document.querySelector('.nav__burger-icon'),
    nav = document.querySelector('.nav'),
    navList = document.querySelector('.nav-list'),
    mainHeader = document.querySelector('.main-header');
export let modalBg;

// Burger-menu

burgerIcon.addEventListener('click', () => {
    if (!burgerIcon.classList.contains('nav__burger-icon_active')) {
        openBurgerMenu();
    } else {
        closeBurgerMenu();
    }
});

function openBurgerMenu() {
    mainHeader.style.position = 'static';
    nav.classList.add('nav_open');
    nav.style.transition = '.7s';
    burgerIcon.classList.add('nav__burger-icon_active');

    showModalBg();
    document.body.style.overflow = 'hidden';
}

function closeBurgerMenu() {
    nav.classList.remove('nav_open');
    nav.style.transition = '.7s';
    burgerIcon.classList.remove('nav__burger-icon_active');

    hideModalBg();
    document.body.style.overflow = '';
    setTimeout(() => mainHeader.style.position = 'relative', 700);
}

// Pets-page - Burger-menu - Light Theme

if (window.location.href.includes('/pets/')) {
    nav.style.backgroundColor = '#FFFFFF';
}

// Burger-menu - Links

navList.addEventListener('click', (e) => {
    if (screen.width < 768) {
        if (e.target.classList.contains('nav-link')) {
            e.preventDefault();
            closeBurgerMenu();

            setTimeout(() => {
                window.location = e.target.href;
            }, 700);
        }
    }
});

// Modal Bg (Layer under Burger-menu)

function createModalBg() {
    modalBg = document.createElement('div');
    modalBg.classList.add('modal-bg');
    document.body.prepend(modalBg);
};

createModalBg();

export function showModalBg() {
    clearModal();
    document.body.style.position = 'static';
    modalBg.style.display = 'flex';
    modalBg.style.transition = '.7s';

    setTimeout(() => modalBg.style.opacity = '1', 200);
}

function hideModalBg() {
    modalBg.style.opacity = '0';
    modalBg.style.transition = '.7s';

    setTimeout(() => modalBg.style.display = 'none', 300);
}

modalBg.addEventListener('click', (e) => {
    // Close burger-menu
    if (nav.classList.contains('nav_open')) {
        closeBurgerMenu();
    }

    // Close pop-up
    if (!e.target.closest('.popup__pet-card') || e.target.classList.contains('popup__close-btn') || e.target.closest('.popup__close-btn')) {
        hideModalBg();
        document.body.style.overflow = '';
    }
});