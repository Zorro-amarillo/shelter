'use strict';

// Self-evaluation

console.log(
`Оценка работы - 110 баллов (все пункты выполнены).
Для проверки использовался RSS Tasks Checklist (задание Shelter. Week-3) - https://rolling-scopes-school.github.io/checklist/
`
);

// Variables

const burgerIcon = document.querySelector('.nav__burger-icon'),
    nav = document.querySelector('.nav'),
    navList = document.querySelector('.nav-list'),
    mainHeader = document.querySelector('.main-header');
let modalBg;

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

function showModalBg() {
    modalBg.innerHTML = '';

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

export { modalBg, showModalBg };