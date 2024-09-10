import { modalBg, showModalBg } from '../main/script.js';

'use strict';

// Variables

const cardsContainer = document.querySelector('.cards-container'),
    page = document.querySelector('.page_active'),
    pageFirst = document.querySelector('.page_first'),
    pageLast = document.querySelector('.page_last'),
    pageNext = document.querySelector('.page_next'),
    pagePrev = document.querySelector('.page_prev');
let mainArr = [],
    randomArr,
    petCard,
    petImg,
    petName,
    petBtn,
    allArrays = [],
    pageNum = 1,
    pages,
    subArray,
    petsPerPage,
    clickedData,
    imgWrap,
    petCardInner,
    clickedPet,
    arr8Pets = [],
    arr6Pets = [],
    arr3Pets = [],
    arrForPage,
    arrFor1280px = [],
    arrFor768px = [],
    arrFor320px = [];

// Count Pages

function countPages() {
    if (screen.width < 769 && screen.width > 320) {
        pages = 8;
    } else if (screen.width < 321) {
        pages = 16;
    } else {
        pages = 6;
    }

    petsPerPage = mainArr.length / pages;

    return petsPerPage;
}

// Get Data

const src = '../../data/pets.json';
let data;

async function getData() {
    const res = await fetch(src);
    data = await res.json();

    return data;
};

// Get Arrays of Indexes

for (let i = 1; i <= 6; i++) {
    getData().then(() => {
        getMainArr();
    });
}

function getMainArr() {
    for (let i = 0; i < data.length; i++) {
        mainArr.push(i);
    }

    return mainArr;
}

function randomSubArrays() {
    arr8Pets = getAllArrays(8);
    arr6Pets = getAllArrays(6);
    arr3Pets = getAllArrays(3);

    function getAllArrays(num) {
        allArrays = [];

        for (let i = 0; i < mainArr.length; i += num) {
            subArray = [];

            for (let j = 0; j < num; j++) {
                subArray.push(mainArr[i + j]);
            }

            randomArr = subArray.sort((a, b) => 0.5 - Math.random());

            allArrays.push(randomArr);
        }

        return allArrays;
    }

    return (arr8Pets, arr6Pets, arr3Pets);
}

function copySubArrays() {
    arrFor1280px = [...arr8Pets];
    arrFor768px = [...arr6Pets];
    arrFor320px = [...arr3Pets];

    return (arrFor1280px, arrFor768px, arrFor320px);
}

function getArrForPage(num) {
    if (num === 8) {
        arrForPage = arrFor1280px;
    } else if (num === 6) {
        arrForPage = arrFor768px;
    } else if (num === 3) {
        arrForPage = arrFor320px;
    }

    return (arrForPage);
}

// Show Pets

getData().then(() => {
    countPages();
    randomSubArrays();
    copySubArrays();
    getArrForPage(petsPerPage);

    cardsContainer.innerHTML = '';
    createPetCards(arrForPage, pageNum);
    showPageNum();
    changePageClass();
});

function createPetCards(arr, page) {
    arr[page - 1].forEach(index => {
        showPetCards(data[index]);
    });
}

function showPetCards(pet) {
    petCard = document.createElement('div');
    petCard.classList.add('pet-card_active', 'card');
    petCard.setAttribute('data-pet', pet['name']);
    cardsContainer.append(petCard);

    petImg = document.createElement('img');
    petImg.classList.add('pet-card__photo');
    petImg.src = pet['img'];
    petName = document.createElement('p');
    petName.classList.add('pet-card__pet-name', 'pet-name');
    petName.innerText = pet['name'];
    petBtn = document.createElement('button');
    petBtn.classList.add('button-transparent');
    petBtn.innerText = 'Learn more';
    petCard.append(petImg, petName, petBtn);
}

// Show Pagination

function showPageNum() {
    page.innerText = pageNum;
}

pageFirst.addEventListener('click', () => {
    pageNum = 1;
    changePageClass();
    showPageNum(pageNum);

    cardsContainer.innerHTML = '';
    createPetCards(arrForPage, pageNum);
});

pageLast.addEventListener('click', () => {
    pageNum = pages;
    changePageClass();
    showPageNum();

    cardsContainer.innerHTML = '';
    createPetCards(arrForPage, pageNum);
});

pageNext.addEventListener('click', () => {
    pageNum += 1;

    if (pageNum > pages) {
        pageNum = pages;
    };

    changePageClass();
    showPageNum();

    cardsContainer.innerHTML = '';
    createPetCards(arrForPage, pageNum);
});

pagePrev.addEventListener('click', () => {
    pageNum -= 1;

    if (pageNum < 1) {
        pageNum = 1;
    };

    changePageClass();
    showPageNum();

    cardsContainer.innerHTML = '';
    createPetCards(arrForPage, pageNum);
});

function changePageClass() {
    if (pageNum >= pages) {
        pageNext.classList.add('btn-paginator-inactive');
        pageLast.classList.add('btn-paginator-inactive');
        pageFirst.classList.remove('btn-paginator-inactive');
        pagePrev.classList.remove('btn-paginator-inactive');
    } else if (pageNum <= 1) {
        pageFirst.classList.add('btn-paginator-inactive');
        pagePrev.classList.add('btn-paginator-inactive');
        pageNext.classList.remove('btn-paginator-inactive');
        pageLast.classList.remove('btn-paginator-inactive');
    } else {
        [pageNext, pageLast, pageFirst, pagePrev].forEach(item => item.classList.remove('btn-paginator-inactive'));
    };
}

// Window resize

window.addEventListener('resize', () => {
    getData().then(() => {
        countPages();
        getArrForPage(petsPerPage);

        if (pageNum > pages) {
            pageNum = pages;
            showPageNum();
        };

        cardsContainer.innerHTML = '';
        createPetCards(arrForPage, pageNum);
        changePageClass();
    });
});

// Pets pop-up

cardsContainer.addEventListener('click', (e) => {
    if (e.target.closest('.card')) {
        clickedPet = e.target.closest('.card').getAttribute('data-pet');

        getClickedCard();
        openPetPopup();
    }
});

function getClickedCard() {
    clickedData = data.find(card => card.name === clickedPet);

    return clickedData;
}

function openPetPopup() {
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
    petImg.src = clickedData['img'];
    imgWrap.append(petImg);

    petName = document.createElement('h3');
    petName.classList.add('pet-name', 'popup__pet-name');
    petName.innerText = clickedData['name'];
    const petType = document.createElement('h4');
    petType.classList.add('popup__pet-type');
    petType.textContent = clickedData['type'] + ' - ' + clickedData['breed'];
    const petDescription = document.createElement('p');
    petDescription.classList.add('popup__pet-description');
    petDescription.innerText = clickedData['description'];
    const petProperties = document.createElement('ul');
    petProperties.classList.add('popup__pet-properties');
    petCardInner.append(petName, petType, petDescription, petProperties);

    for (let i = 5; i < Object.keys(clickedData).length; i++) {
        const firstLetter = Object.keys(clickedData)[i][0];
        const newKey = Object.keys(clickedData)[i].replace(firstLetter, firstLetter.toUpperCase());
        const petProperty = document.createElement('li');
        petProperty.classList.add('popup__pet-property-item');
        petProperties.append(petProperty);

        let petPropValue;

        if (typeof Object.values(clickedData)[i] === 'string') {
            petPropValue = Object.values(clickedData)[i];
        } else if (Array.isArray(Object.values(clickedData)[i])) {
            petPropValue = Object.values(clickedData)[i].join(', ');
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