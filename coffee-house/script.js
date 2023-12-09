let menuBtn = document.querySelector(".menu-btn");
let burgerMenu = document.querySelector(".burger-menu");
let lineOne = document.querySelector(".line-1");
let lineTwo = document.querySelector(".line-2");
let bothLines = document.querySelector(".menu-btn_line");
let body = document.querySelector("body");
let burgerLink = document.querySelectorAll(".burger-text");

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
