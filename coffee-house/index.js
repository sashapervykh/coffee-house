import { coffeeList, teaList, dessertsList } from "./products.js";

let menuBtn = document.querySelector(".menu-btn");
let burgerMenu = document.querySelector(".burger-menu");
let lineOne = document.querySelector(".line-1");
let lineTwo = document.querySelector(".line-2");
let bothLines = document.querySelector(".menu-btn_line");
let body = document.querySelector("body");
let burgerLink = document.querySelectorAll(".burger-text");
let slider = document.querySelector(".slider-wrapper");
let nextBtn = document.querySelector(".next");
let prevBtn = document.querySelector(".prev");
let sliderPosition = 0;
/* 
let contrLine2 = document.getElementById("#ContrLine3");
let contrLine3 = document.getElementById("#ContrLine3");*/
let contrLines = document.querySelectorAll(".contr-line");
let contrLineIdx = 0;
let contrLine1 = document.getElementById("#ContrLine1");
menuBtn.addEventListener("click", () => {
  burgerMenu.classList.toggle("burger-menu__active");
  lineOne.classList.toggle("line-1_crossed");
  lineTwo.classList.toggle("line-2_crossed");
  bothLines.classList.toggle("line__crossed");
  body.classList.toggle("burger-body");
});

burgerLink.forEach((elem) => {
  elem.addEventListener("click", () => {
    burgerMenu.classList.toggle("burger-menu__active");
    lineOne.classList.toggle("line-1_crossed");
    lineTwo.classList.toggle("line-2_crossed");
    bothLines.classList.toggle("line__crossed");
    body.classList.toggle("burger-body");
  });
});

nextBtn.addEventListener("click", () => {
  contrLines[contrLineIdx].classList.remove("active-line");
  if (sliderPosition >= (slider.offsetWidth * 2) / 3) {
    sliderPosition = 0;
    contrLineIdx = 0;
  } else {
    sliderPosition = sliderPosition + slider.offsetWidth / 3;
    contrLineIdx++;
  }
  slider.style.transform = "translateX(-" + sliderPosition + "px)";
  contrLines[contrLineIdx].classList.add("active-line");
});

prevBtn.addEventListener("click", () => {
  contrLines[contrLineIdx].classList.remove("active-line");
  if (sliderPosition === 0) {
    sliderPosition = (slider.offsetWidth * 2) / 3;
    contrLineIdx = 2;
  } else {
    sliderPosition = sliderPosition - slider.offsetWidth / 3;
    contrLineIdx--;
  }
  slider.style.transform = "translateX(-" + sliderPosition + "px)";
  contrLines[contrLineIdx].classList.add("active-line");
});

function changeToRight() {
  contrLines[contrLineIdx].classList.remove("active-line");
  if (sliderPosition >= (slider.offsetWidth * 2) / 3) {
    sliderPosition = 0;
    contrLineIdx = 0;
  } else {
    sliderPosition = sliderPosition + slider.offsetWidth / 3;
    contrLineIdx++;
  }
  slider.style.transform = "translateX(-" + sliderPosition + "px)";
  contrLines[contrLineIdx].classList.add("active-line");
}

let darkLines = document.querySelector(".dark-line");

/* function changeDarkLine(darkLines) {
  darkLines.style.width = `${darkLines.offsetWidth + 7.4}px`;
}

changeDarkLine(darkLines); */

const changeSlideInterval = setInterval(changeToRight, 5000);

changeSlideInterval();
/* let initialPosition;
let firstPosition;
let secondPosition;
let finalPosition;
let swipeStep;

function beginSwipe(event) {
  initialPosition = event.clientX;
  slider.style.transition = "";
  /*document.addEventListener('touchmove', swipeAction);
  document.addEventListener('touchend', swipeEnd);*/
/* document.addEventListener("mousemove", continueSwipe(event));
  document.addEventListener("mouseup", finishSwipe);
}
/*
function continueSwipe(event) {
  swipeStep = slider.style.transform.match(/[-0-9.]+(?=px)/);
  secondPosition = firstPosition - event.clientX;
  firstPosition = event.clientX;
  slider.style.transform = `translateX(${swipeStep - secondPosition}px)`;
}

slider.addEventListener("click", (event) => {
  beginSwipe(event);
  continueSwipe(event);
});

function finishSwipe() {
  finalPosition = initialPosition - firstPosition;

  // document.removeEventListener("touchmove", swipeAction);
  document.removeEventListener("mousemove", continueSwipe);
  // document.removeEventListener("touchend", swipeEnd);
  document.removeEventListener("mouseup", finishSwipe);

  if (initialPosition < firstPosition) {
    contrLines[contrLineIdx].classList.remove("active-line");
    if (sliderPosition >= (slider.offsetWidth * 2) / 3) {
      sliderPosition = 0;
      contrLineIdx = 0;
    } else {
      sliderPosition = sliderPosition + slider.offsetWidth / 3;
      contrLineIdx++;
    }
    slider.style.transform = "translateX(-" + sliderPosition + "px)";
    contrLines[contrLineIdx].classList.add("active-line");
    console.log(sliderPosition);
  } else if (posInit > posX1) {
    contrLines[contrLineIdx].classList.remove("active-line");
    if (sliderPosition >= (slider.offsetWidth * 2) / 3) {
      sliderPosition = 0;
      contrLineIdx = 0;
    } else {
      sliderPosition = sliderPosition + slider.offsetWidth / 3;
      contrLineIdx++;
    }
    slider.style.transform = "translateX(-" + sliderPosition + "px)";
    contrLines[contrLineIdx].classList.add("active-line");
    console.log(sliderPosition);
  }
}
*/
