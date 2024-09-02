'use strict';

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
    burgerLines = burgerIcon.querySelectorAll('.nav__burger-line'),
    nav = document.querySelector('.nav'),
    navList = document.querySelector('.nav-list'),
    mainHeader = document.querySelector('.main-header'),
    headerContainer = document.querySelector('.header-container'),
    petsSliderWrap = document.querySelector('.pets-slider__wrap'),
    petsArrowNext = document.querySelector('.arrow_next'),
    petsArrowPrev = document.querySelector('.arrow_prev'),
    allPets = document.querySelectorAll('.pet-card');
let modalBg,
    petCard,
    petImg,
    petName,
    petBtn,
    randomArr,
    allIndexes,
    petIndex,
    petsNumber;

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
    document.body.append(modalBg);
};

createModalBg();

function showModalBg() {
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
    closeBurgerMenu();
});

// Main Page - Slider-Carousel

const src = '../../data/pets.json';
let data;

async function getData() {
    const res = await fetch(src);
    data = await res.json();

    return data;
}

petIndex = 0;

getData().then(() => {
    randomizeArr(data);
    showPets(data, randomArr);
    checkScreenWidth();
    slidePetCards(petIndex);
    changeCardClass(petIndex);
});

function randomizeArr(arr) {
    allIndexes = [];

    for (let i = 0; i < arr.length; i++) {
        allIndexes.push(i);
    }

    randomArr = allIndexes.sort((a, b) => 0.5 - Math.random());
    console.log('Random Pets:', randomArr);

    return randomArr;
}

function showPets(dataArr, randomIndexes) {
    petsSliderWrap.innerHTML = '';

    randomIndexes.forEach(index => {
        createPetCard(dataArr[index]);
    });
}

function createPetCard(pet) {
    petCard = document.createElement('div');
    petCard.classList.add('pet-card');
    petsSliderWrap.append(petCard);

    petImg = document.createElement('img');
    petImg.src = pet['img'];
    petName = document.createElement('p');
    petName.classList.add('pet-name');
    petName.innerText = pet['name'];
    petBtn = document.createElement('button');
    petBtn.classList.add('button-transparent');
    petBtn.innerText = 'Learn more';
    petCard.append(petImg, petName, petBtn);
}

let turn,
    transformation = 0, // sliderOffset = turn * 2
    offset = 0;

function checkScreenWidth() {
    if (screen.width > 1080) {
        petsNumber = 3;

        if (screen.width > 1080 && screen.width < 1160) {
            turn = -100;
        } else if (screen.width > 1159 && screen.width < 1200) {
            turn = -105;
        } else {
            turn = -109.3;
        }

    } else if (screen.width < 1081 && screen.width > 767 ) {
        petsNumber = 2;
        turn = -107;
    } else if (screen.width < 768) {
        petsNumber = 1;
        turn = -100;
    }

    // console.log(petsNumber, turn);
    return (petsNumber, turn);
}

function slidePetCards(offset) {
    transformation += offset;

    if (transformation < turn) {
        transformation = 0;

        getData().then(() => {
            randomizeArr(data);
            showPets(data, randomArr);
            changeCardClass(petIndex);
        });
    } else if (transformation > 0) {
        transformation = turn;

        getData().then(() => {
            randomizeArr(data);
            showPets(data, randomArr);
            changeCardClass(petIndex);
        });
    };

    petsSliderWrap.style.transform = `translate(${transformation}%)`;
    petsSliderWrap.style.transition = 'transform .7s';
}

petsArrowNext.addEventListener('click', () => {
    slidePetCards(turn);

    petIndex += petsNumber;
    if (petIndex > petsNumber) {
        petIndex = 0;
    }

    getData().then(changeCardClass(petIndex));
});

petsArrowPrev.addEventListener('click', () => {
    slidePetCards(-turn);

    petIndex -= petsNumber;
    if (petIndex < 0) {
        petIndex = petsNumber;
    }

    getData().then(changeCardClass(petIndex));
});

function changeCardClass(index) {
    // console.log(petIndex);

    [...petsSliderWrap.children].forEach(item => {
        item.classList.remove('pet-card_active');
    });

    for (let i = index; i < index + petsNumber; i++) {
        // console.log([...petsSliderWrap.children][i]);

        [...petsSliderWrap.children][i].classList.add('pet-card_active');
    }
}

window.addEventListener('resize', () => {
    console.log(screen.width);

    petIndex = 0;
    transformation = 0;

    getData().then(() => {
        // randomizeArr(data);
        showPets(data, randomArr);
        checkScreenWidth();
        slidePetCards(petIndex);
        changeCardClass(petIndex);
    });
});