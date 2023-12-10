import { coffeeList, teaList, dessertsList } from "./products.js";

let menuBtn = document.querySelector(".menu-btn");
let burgerMenu = document.querySelector(".burger-menu");
let lineOne = document.querySelector(".line-1");
let lineTwo = document.querySelector(".line-2");
let bothLines = document.querySelector(".menu-btn_line");
let body = document.querySelector("body");
let burgerLink = document.querySelectorAll(".burger-text");
let menuType = document.querySelectorAll(".menu-type");
let menuGrid = document.getElementById("menuGrid");
let loadBtn = document.querySelector(".circle-btn");
let openedMenu = false;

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

function createMenuItem(parent, type, list, number) {
  let menuItem = document.createElement("div");
  menuItem.classList.add("menu-item");
  parent.appendChild(menuItem);
  let itemPhoto = document.createElement("div");
  itemPhoto.classList.add("item-photo");
  menuItem.appendChild(itemPhoto);
  let itemIMG = document.createElement("img");
  itemIMG.classList.add("coffee-1");
  itemIMG.src = `./assets/menu/${type}-${number + 1}.png`;
  itemPhoto.appendChild(itemIMG);
  let itemText = document.createElement("div");
  itemText.classList.add("item-text");
  menuItem.appendChild(itemText);
  let typeDescription = document.createElement("div");
  typeDescription.classList.add("type-description");
  itemText.appendChild(typeDescription);
  let itemTitle = document.createElement("div");
  itemTitle.classList.add("item-title");
  itemTitle.innerText = list[number].name;
  typeDescription.appendChild(itemTitle);
  let itemDescription = document.createElement("div");
  itemDescription.classList.add("item-description");
  itemDescription.innerText = list[number].description;
  typeDescription.appendChild(itemDescription);
  let itemPrice = document.createElement("div");
  itemPrice.classList.add("item-price");
  itemText.appendChild(itemPrice);
  itemPrice.innerText = list[number].price;
}

menuType.forEach((elem) => {
  elem.addEventListener("click", () => {
    let activeMenu = document.querySelector(".active");
    let menuIcon = activeMenu.querySelector(".menu-type_icon");
    activeMenu.classList.remove("active");
    menuIcon.classList.remove("no-back");
    elem.classList.add("active");
    elem.querySelector(".menu-type_icon").classList.add("no-back");
    while (menuGrid.hasChildNodes()) {
      menuGrid.firstChild.remove();
    }
    let type = elem.innerText.toLowerCase();
    let list;
    switch (type) {
      case "coffee":
        list = coffeeList;
        break;
      case "tea":
        list = teaList;
        break;
      case "dessert":
        list = dessertsList;
    }

    let amountOfElements;
    if (window.innerWidth <= 768) {
      amountOfElements = 4;
    } else {
      amountOfElements = list.length;
    }

    for (let i = 0; i < amountOfElements; i++) {
      createMenuItem(menuGrid, type, list, i);
    }

    if (window.innerWidth <= 768 && list.length > 4) {
      if (loadBtn.classList.contains("circle-btn_disabled")) {
        loadBtn.classList.remove("circle-btn_disabled");
      }

      if (!loadBtn.classList.contains("circle-btn")) {
        loadBtn.classList.add("circle-btn");
      }
    }

    if (list.length < 5) {
      if (!loadBtn.classList.contains("circle-btn_disabled")) {
        loadBtn.classList.add("circle-btn_disabled");
      }

      if (loadBtn.classList.contains("circle-btn")) {
        loadBtn.classList.remove("circle-btn");
      }
    }

    openedMenu = false;
  });
});

loadBtn.addEventListener("click", () => {
  loadBtn.classList.add("circle-btn_disabled");
  loadBtn.classList.remove("circle-btn");
  let amountOfElements = document.querySelectorAll(".menu-type").length;
  let type = document.querySelector(".active").innerText.toLowerCase();
  let list;
  switch (type) {
    case "coffee":
      list = coffeeList;
      break;
    case "tea":
      list = teaList;
      break;
    case "dessert":
      list = dessertsList;
  }

  let hiddenItems = document.querySelectorAll(".menu-item_hidden");
  if (hiddenItems.length > 0) {
    for (let i = 0; i < hiddenItems.length; i++) {
      hiddenItems[i].classList.remove("menu-item_hidden");
      console.log(1);
    }
  } else {
    for (let i = list.length - amountOfElements - 1; i < list.length; i++) {
      createMenuItem(menuGrid, type, list, i);
    }
  }

  openedMenu = true;
});

function changeWithResize() {
  let menuItem = document.querySelectorAll(".menu-item");

  if (window.innerWidth <= 768 && menuItem.length > 4 && !openedMenu) {
    for (let i = 4; i < menuItem.length; i++) {
      menuItem[i].classList.add("menu-item_hidden");
    }
  }

  let type = document.querySelector(".active").innerText.toLowerCase();
  let list;
  switch (type) {
    case "coffee":
      list = coffeeList;
      break;
    case "tea":
      list = teaList;
      break;
    case "dessert":
      list = dessertsList;
  }

  if (window.innerWidth > 768 && list.length > 4 && menuItem.length < 5) {
    for (let i = 4; i < list.length; i++) {
      createMenuItem(menuGrid, type, list, i);
    }
  }

  if (window.innerWidth <= 768 && !openedMenu && list.length > 4) {
    if (loadBtn.classList.contains("circle-btn_disabled")) {
      loadBtn.classList.remove("circle-btn_disabled");
    }

    if (!loadBtn.classList.contains("circle-btn")) {
      loadBtn.classList.add("circle-btn");
    }
  }
}

window.onresize = changeWithResize;

console.log(menuType);
