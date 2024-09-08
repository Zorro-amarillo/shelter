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
    allIndexes = [],
    petsPerPage;

let random;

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
    // console.log('Pages:', pages);
    // console.log('Pets per page', petsPerPage);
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

function getSubArrays() {
    // console.log(mainArr);
    allArrays = [];

    for (let i = 0; i < mainArr.length; i += petsPerPage) {
        subArray = [];

        for (let j = 0; j < petsPerPage; j++) {
            subArray.push(mainArr[i + j]);
        }

        randomArr = subArray.sort((a, b) => 0.5 - Math.random());

        allArrays.push(randomArr);
    }

    // console.log('Pet arrays:', allArrays);
    return allArrays;
}

// Show Pets

getData().then(() => {
    countPages();
    getSubArrays();

    cardsContainer.innerHTML = '';
    createPetCards(pageNum);
});

function createPetCards(page) {
    allArrays[page - 1].forEach(index => {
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

// Show Page Number

showPageNum();

function showPageNum() {
    page.innerText = pageNum;
}

pageFirst.addEventListener('click', () => {
    pageNum = 1;
    changePageClass();
    showPageNum(pageNum);

    cardsContainer.innerHTML = '';
    createPetCards(pageNum);
});

pageLast.addEventListener('click', () => {
    pageNum = pages;
    changePageClass();
    showPageNum();

    cardsContainer.innerHTML = '';
    createPetCards(pageNum);
});

pageNext.addEventListener('click', () => {
    pageNum += 1;

    if (pageNum > pages) {
        pageNum = pages;
    };

    changePageClass();
    showPageNum();

    cardsContainer.innerHTML = '';
    createPetCards(pageNum);
});

pagePrev.addEventListener('click', () => {
    pageNum -= 1;

    if (pageNum < 1) {
        pageNum = 1;
    };

    changePageClass();
    showPageNum();

    cardsContainer.innerHTML = '';
    createPetCards(pageNum);
});

changePageClass();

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

        cardsContainer.innerHTML = '';
        createPetCards(pageNum);
    });
});