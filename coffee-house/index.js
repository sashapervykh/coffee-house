import { coffeeList, teaList, dessertsList } from "./products.js";

let menuBtn = document.querySelector(".menu-btn");
let burgerMenu = document.querySelector(".burger-menu");
let lineOne = document.querySelector(".line-1");
let lineTwo = document.querySelector(".line-2");
let bothLines = document.querySelector(".menu-btn_line");
let body = document.querySelector("body");
let burgerLink = document.querySelectorAll(".burger-text");
let slider = document.querySelector(".slider-wrapper");
let prodWrapper = document.querySelector(".prod-wrapper");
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

function changeToLeft() {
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
}

let darkLines = document.querySelector(".dark-line");

/* function changeDarkLine(darkLines) {
  darkLines.style.width = `${darkLines.offsetWidth + 7.4}px`;
}

changeDarkLine(darkLines); */

let isActive = true;

const changeSlideInterval = setInterval(function () {
  if (isActive) {
    changeToRight();
  }
}, 5000);

slider.addEventListener("mouseover", () => {
  isActive = false;
});

slider.addEventListener("mouseout", () => {
  isActive = true;
});

changeSlideInterval;

let initialPosition;
let finalPosition;

function beginMouseClick(event) {
  initialPosition = event.clientX;
  console.log("Initial:", initialPosition);
}

function finishMouseClick(event) {
  finalPosition = event.clientX;
  console.log("Final:", finalPosition);
  if (initialPosition !== null) {
    if (initialPosition < finalPosition) {
      changeToLeft();
    } else if (initialPosition > finalPosition) {
      changeToRight();
    }
  }

  initialPosition = null;
}

prodWrapper.addEventListener("mousedown", (event) => {
  beginMouseClick(event);
});

prodWrapper.addEventListener("mouseup", (event) => {
  finishMouseClick(event);
});

let initialSwipePosition;
let finalSwipePosition;

function beginSwipe(event) {
  initialSwipePosition = event.touches[0].clientX;
}

function finishSwipe(event) {
  console.log(event);
  finalSwipePosition = event.changedTouches[0].clientX;

  if (initialSwipePosition !== null) {
    if (initialSwipePosition < finalSwipePosition) {
      changeToLeft();
    } else if (initialSwipePosition > finalSwipePosition) {
      changeToRight();
    }
  }

  initialSwipePosition = null;
}

prodWrapper.addEventListener("touchstart", (event) => {
  beginSwipe(event);
});

prodWrapper.addEventListener("touchend", (event) => {
  finishSwipe(event);
});
