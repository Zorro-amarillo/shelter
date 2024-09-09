'use strict';

import { modalBg, showModalBg } from './script.js';

const petsSliderWrap = document.querySelector('.pets-slider__wrap'),
    petsArrowNext = document.querySelector('.arrow_next'),
    petsArrowPrev = document.querySelector('.arrow_prev');
let petCard,
    petCardInner,
    petImg,
    petName,
    petBtn,
    randomArr,
    petIndex,
    petsNumber,
    clickedData,
    imgWrap,
    mainArr = [],
    pages,
    pageNum,
    petsPerPage,
    allArrays = [],
    subArray,
    prevClick = 0,
    nextClick = 0;

// Main Page - Slider-Carousel
// Get Data

const src = '../../data/pets.json';
let data;

async function getData() {
    const res = await fetch(src);
    data = await res.json();

    return data;
};

petIndex = 0;
pageNum = 1;

// Count Pages

function countPages() {
    if (screen.width < 769 && screen.width > 320) {
        pages = 24;
    } else if (screen.width < 321) {
        pages = 48;
    } else {
        pages = 16;
    }

    petsPerPage = mainArr.length / pages;

    return petsPerPage;
}

// Get Arrays of Indexes

for (let i = 1; i <= 6; i++) {
    getData().then(() => {
        getMainArr();
    });
}

getData().then(() => {
    countPages();
    getSubArrays();
    clearPetSlider();
    createPetCards();
    checkScreenWidth();
    slidePetCards(petIndex);
    changeCardClass(petIndex);
});

function getMainArr() {
    for (let i = 0; i < data.length; i++) {
        mainArr.push(i);
    }

    return mainArr;
}

function getSubArrays() {
    allArrays = [];

    for (let i = 0; i < mainArr.length; i += petsPerPage) {
        subArray = [];

        for (let j = 0; j < petsPerPage; j++) {
            subArray.push(mainArr[i + j]);
        }

        randomArr = subArray.sort((a, b) => 0.5 - Math.random());

        allArrays.push(randomArr);
    }

    return allArrays;
}

// Show Pets Slider

function clearPetSlider() {
    if (petsSliderWrap) {
        petsSliderWrap.innerHTML = '';
    }
}

function createPetCards() {
    // console.log(allArrays);
    allArrays.forEach(item => {
        item.forEach(index => {
            showPetSlide(data[index]);
        });
    });
}

function showPetSlide(pet) {
    petCard = document.createElement('div');
    petCard.classList.add('pet-card');
    petCard.setAttribute('data-pet', pet['name']);
    petsSliderWrap.append(petCard);

    petImg = document.createElement('img');
    petImg.classList.add('pet-img');
    petImg.src = pet['img'];
    petName = document.createElement('p');
    petName.classList.add('pet-name');
    petName.innerText = pet['name'];
    petBtn = document.createElement('button');
    petBtn.classList.add('button-transparent');
    petBtn.innerText = 'Learn more';
    petCard.append(petImg, petName, petBtn);
}

// Change Slider

let turn,
    transformation = 0,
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

    return (petsNumber, turn);
}

function slidePetCards(offset) {
    transformation += offset;

    petsSliderWrap.style.transform = `translate(${transformation}%)`;
    petsSliderWrap.style.transition = 'transform .7s';
}

if (petsArrowNext) {
    petsArrowNext.addEventListener('click', () => {
        nextClick++;

        if (nextClick > 2) {
            nextClick = 2;
        }

        slidePetCards(turn);

        petIndex += petsNumber;
        pageNum += 1;
        // console.log('petIndex', petIndex);
        // console.log(pageNum);
        getData().then(changeCardClass(petIndex));


        if (pageNum > allArrays.length - 1) {
            allArrays.push(...allArrays);
            createPetCards();
        }

    });
};

if (petsArrowPrev) {
    petsArrowPrev.addEventListener('click', () => {
        nextClick--;

        if (nextClick >= 1) {
            slidePetCards(-turn);

            petIndex -= petsNumber;
            // console.log('petIndex', petIndex);

            getData().then(changeCardClass(petIndex));
        } else if (nextClick < 1) {
            petIndex = 0;
            transformation = 0;

            getData().then(() => {
                countPages();
                getSubArrays();
                clearPetSlider();
                createPetCards();
                checkScreenWidth();
                slidePetCards(petIndex);
                changeCardClass(petIndex);
            });

            nextClick = 1;
        }

    });
};

function changeCardClass(index) {
    [...petsSliderWrap.children].forEach(item => {
        item.classList.remove('pet-card_active');
    });

    for (let i = index; i < index + petsNumber; i++) {
        [...petsSliderWrap.children][i].classList.add('pet-card_active');
    }
}

// Resize Window

window.addEventListener('resize', () => {
    petIndex = 0;
    transformation = 0;

    getData().then(() => {
        countPages();
        getSubArrays();
        clearPetSlider();
        createPetCards();
        checkScreenWidth();
        slidePetCards(petIndex);
        changeCardClass(petIndex);
    });

});

// Pets pop-up

if (petsSliderWrap) {
    petsSliderWrap.addEventListener('click', (e) => {

        if (e.target.closest('.pet-card')) {
            const clickedPet = e.target.closest('.pet-card').getAttribute('data-pet');

            getClickedCard(clickedPet);
            openPetPopup(clickedData);
        }
    });
};

function getClickedCard(name) {
    clickedData = data.find(card => card.name === name);
    openPetPopup(clickedData);

    return clickedData;
}

function openPetPopup(obj) {
    showModalBg();
    modalBg.innerHTML = '';
    document.body.style.overflow = 'hidden';

    petCard = document.createElement('div');
    petCard.classList.add('pet-card', 'popup__pet-card');
    modalBg.append(petCard);

    imgWrap = document.createElement('div');
    imgWrap.classList.add('popup__img-wrap');
    petCard.append(imgWrap);

    petCardInner = document.createElement('div');
    petCardInner.classList.add('popup__inner');
    petCard.append(petCardInner);

    petImg = document.createElement('img');
    petImg.classList.add('pet-img', 'popup__pet-img');
    petImg.src = obj['img'];
    imgWrap.append(petImg);

    petName = document.createElement('h3');
    petName.classList.add('pet-name', 'popup__pet-name');
    petName.innerText = obj['name'];
    const petType = document.createElement('h4');
    petType.classList.add('popup__pet-type');
    petType.textContent = obj['type'] + ' - ' + obj['breed'];
    const petDescription = document.createElement('p');
    petDescription.classList.add('popup__pet-description');
    petDescription.innerText = obj['description'];
    const petProperties = document.createElement('ul');
    petProperties.classList.add('popup__pet-properties');
    petCardInner.append(petName, petType, petDescription, petProperties);

    for (let i = 5; i < Object.keys(obj).length; i++) {
        const firstLetter = Object.keys(obj)[i][0];
        const newKey = Object.keys(obj)[i].replace(firstLetter, firstLetter.toUpperCase());
        const petProperty = document.createElement('li');
        petProperty.classList.add('popup__pet-property-item');
        petProperties.append(petProperty);

        let petPropValue;

        if (typeof Object.values(obj)[i] === 'string') {
            petPropValue = Object.values(obj)[i];
        } else if (Array.isArray(Object.values(obj)[i])) {
            petPropValue = Object.values(obj)[i].join(', ');
        }

        petProperty.innerHTML = `<b>${newKey}:</b>&nbsp${petPropValue}`;
    };

    showCloseBtn();
}

function showCloseBtn() {
    const popupCloseBtn = document.createElement('div');
    popupCloseBtn.classList.add('popup__close-btn');
    petCard.prepend(popupCloseBtn);

    for (let i = 1; i <= 2; i++) {
        const btnCloseLine = document.createElement('div');
        btnCloseLine.classList.add('close-btn__line');
        popupCloseBtn.append(btnCloseLine);
    }
}