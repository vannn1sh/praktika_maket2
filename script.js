/////////////burger-menu////////////////////
const burgerMenuButton = document.querySelector('.burger-menu');
const burgerMenu = document.querySelector('.burger-menu-opened');
const burgerMenuButtonClose = document.querySelector('.close-btn');

burgerMenuButton.addEventListener('click', function() {
    burgerMenu.classList.add('b-m-show');
});
burgerMenuButtonClose.addEventListener('click', function() {
    burgerMenu.classList.remove('b-m-show');
})






const creditMatcapitalSlider = document.querySelector('.credit-matcapital-slider');
const creditMatcapitalSliderBtnLeft = document.querySelector('.arrow-left');
const creditMatcapitalSlideNum = document.querySelector('.number-slide');
const creditMatcapitalSliderBtnRight = document.querySelector('.arrow-right');
const creditMatcapitalSliderBtnActive = document.querySelector('.active-arrow');

let isMatCapital = true;

creditMatcapitalSliderBtnRight.addEventListener('click', function() {
    if(isMatCapital) {
        creditMatcapitalSlider.style.transform = 'translateX(-50%)';
        this.classList.remove('active-arrow');
        creditMatcapitalSliderBtnLeft.classList.add('active-arrow');
        creditMatcapitalSlideNum.innerHTML = '2/2';
        isMatCapital = !isMatCapital;
    }
});
creditMatcapitalSliderBtnLeft.addEventListener('click', function() {
    if(!isMatCapital) {
        creditMatcapitalSlider.style.removeProperty('transform');
        this.classList.remove('active-arrow');
        creditMatcapitalSliderBtnRight.classList.add('active-arrow');
        creditMatcapitalSlideNum.innerHTML = '1/2';
        isMatCapital = !isMatCapital;
    }
})

////////////////////////////////////////////////////////

const reviewsSlider = document.querySelector('.reviews-slider');
const reviewsSliderBtnLeft = document.querySelector('.reviews-slider-btn-prev');
const reviewsSliderBtnRight= document.querySelector('.reviews-slider-btn-next');
const reviewsSliderSlides = document.querySelectorAll('.slide');

let totalSlides = 3;
let currentIndex = 1;

function updateSliderPosition() {
    const offset = -currentIndex * 100 / totalSlides; 
    reviewsSlider.style.transform = `translateX(${offset}%)`;
    reviewsSliderSlides.forEach(slide => {
        slide.classList.remove('active');
    });
    reviewsSliderSlides[currentIndex].classList.add('active');
}

function nextSlide() {
    if (currentIndex < totalSlides - 1) {
        currentIndex++;
    } else {
        currentIndex = 0;
    }
    updateSliderPosition();
}

function prevSlide() {
    if (currentIndex > 0) {
        currentIndex--;
    } else {
        currentIndex = totalSlides - 1;
    }
    updateSliderPosition();
}

reviewsSliderBtnRight.addEventListener('click', nextSlide);
reviewsSliderBtnLeft.addEventListener('click', prevSlide);


////////////////////////////////////////////////////////

const advantageSlider = document.querySelector('.advantages-container');
const advantageSliderCol1 = document.querySelectorAll('.column1');
const advantageSliderCol2 = document.querySelectorAll('.column2');
const advantageSliderPrev = document.querySelector('.advantages-btn-left');
const advantageSliderNext = document.querySelector('.advantages-btn-right');

let isNormalView = true;
let isCoolDown = false;

function changeColumn() {
    if(isNormalView) {
        advantageSliderCol1.forEach(card => {
            card.classList.replace('column1', 'column2');
        });
        advantageSliderCol2.forEach(card => {
            card.classList.replace('column2', 'column1');
        });  
        isNormalView = false;
    }
    else {
        advantageSliderCol1.forEach(card => {
            card.classList.replace('column2', 'column1');
        });
        advantageSliderCol2.forEach(card => {
            card.classList.replace('column1', 'column2');
        }); 
        isNormalView = true;             
    }
}

advantageSliderNext.addEventListener('click', function() {
    if(!isCoolDown) {
        advantageSlider.style.transition = 'transform 1s ease';
        advantageSlider.style.transform = `translateX(calc(-100% - 27px))`;
        isCoolDown = true;
        setTimeout(() => {
            advantageSlider.style.removeProperty('transform');
            advantageSlider.style.removeProperty('transition');
            changeColumn();
            isCoolDown = false;
        }, 1000);
    }
});
advantageSliderPrev.addEventListener('click', function() {
    if(!isCoolDown) {
        advantageSlider.style.transform = `translateX(calc(-100% - 27px))`;
        changeColumn();
        setTimeout(() => {
            advantageSlider.style.transition = 'transform 1s ease';
            advantageSlider.style.transform = `translateX(0)`;
        }, 1);
        isCoolDown = true;
        setTimeout(() => {
            advantageSlider.style.removeProperty('transform');
            advantageSlider.style.removeProperty('transition');
            isCoolDown = false;
        }, 1000);
    }
});