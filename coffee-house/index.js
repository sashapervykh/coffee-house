import { coffeeList, teaList, dessertsList } from "./products.js";

let menuBtn = document.querySelector(".menu-btn");
let burgerMenu = document.querySelector(".burger-menu");
let lineOne = document.querySelector(".line-1");
let lineTwo = document.querySelector(".line-2");
let bothLines = document.querySelector(".menu-btn_line");
let body = document.querySelector("body");
let burgerLink = document.querySelectorAll(".burger-text");
/* let menuType = document.querySelectorAll(".menu-type");
let menuGrid = document.getElementById("menuGrid");
let loadBtn = document.querySelector(".circle-btn");
let openedMenu = false;
let sizes = ["S", "M", "L"];
let indexes = [1, 2, 3];
let menuItems = document.querySelectorAll(".menu-item"); */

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

/* function createMenuItem(parent, type, list, number, hidden) {
  let menuItem = document.createElement("div");
  menuItem.classList.add("menu-item");
  parent.appendChild(menuItem);
  if (hidden) {
    menuItem.classList.add("menu-item_hidden");
  }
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
  menuItems = document.querySelectorAll(".menu-item");
  // createSpecificModal(menuItems);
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

    /* let amountOfElements;
    if (window.innerWidth <= 768) {
      amountOfElements = 4;
    } else {
      amountOfElements = list.length;
    }*/

/* for (let i = 0; i < list.length; i++) {
      if (i < 4) {
        createMenuItem(menuGrid, type, list, i, false);
      } else {
        createMenuItem(menuGrid, type, list, i, true);
      }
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
    menuItems = document.querySelectorAll(".menu-item");
    createSpecificModal(menuItems);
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
    }
  }
  /* else {
    for (let i = list.length - amountOfElements - 1; i < list.length; i++) {
      createMenuItem(menuGrid, type, list, i);
    }
  }*/
/*
  openedMenu = true;
});

function changeWithResize() {
  let menuItem = document.querySelectorAll(".menu-item");

  /* if (window.innerWidth <= 768 && menuItem.length > 4 && !openedMenu) {
    for (let i = 4; i < menuItem.length; i++) {
      menuItem[i].classList.add("menu-item_hidden");
    }
  } */

/* let type = document.querySelector(".active").innerText.toLowerCase();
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

  /* if (window.innerWidth > 768 && list.length > 4 && menuItem.length < 5) {
    for (let i = 4; i < list.length; i++) {
      createMenuItem(menuGrid, type, list, i);
    }
  } */

/* if (window.innerWidth <= 768 && !openedMenu && list.length > 4) {
    if (loadBtn.classList.contains("circle-btn_disabled")) {
      loadBtn.classList.remove("circle-btn_disabled");
    }

    if (!loadBtn.classList.contains("circle-btn")) {
      loadBtn.classList.add("circle-btn");
    }
  }
}

window.onresize = changeWithResize;

function createModalBtn(parent, list, section, index, tab) {
  for (let i = 0; i < 3; i++) {
    let btn = document.createElement("div");
    btn.classList.add("modal-btn");
    parent.appendChild(btn);
    let modalIdx = document.createElement("div");
    modalIdx.classList.add("modal-idx");
    modalIdx.innerText = tab[i];

    btn.appendChild(modalIdx);
    let modalBtnText = document.createElement("div");
    modalBtnText.classList.add("modal-btn_text");
    if (section === "sizes") {
      modalBtnText.innerText =
        list[index][`${section}`][tab[i].toLowerCase()]["size"];
      btn.classList.add("sizes");
    } else {
      modalBtnText.innerText = list[index][`${section}`][tab[i] - 1]["name"];
      btn.classList.add("additives");
    }
    btn.appendChild(modalBtnText);
    if (tab[i] === "S") {
      modalIdx.classList.add("modal-active-svg");
      modalBtnText.classList.add("modal-active-txt");
      btn.classList.add("modal-active");
    }
  }
}

function chooseSize(listOfButtons, list, index, price) {
  listOfButtons.forEach((elem) => {
    elem.addEventListener("click", () => {
      if (!elem.classList.contains("modal-active")) {
        let totalSum = Number(price.innerText.substring(1));

        document
          .querySelector(".modal-active")
          .classList.remove("modal-active");
        let prevOption = document
          .querySelector(".modal-active-svg")
          .innerText.toLowerCase();
        let deducted = Number(list[index]["sizes"][prevOption]["add-price"]);
        totalSum -= deducted;
        document
          .querySelector(".modal-active-svg")
          .classList.remove("modal-active-svg");
        document
          .querySelector(".modal-active-txt")
          .classList.remove("modal-active-txt");
        elem.classList.add("modal-active");
        elem.querySelector(".modal-idx").classList.add("modal-active-svg");
        elem.querySelector(".modal-btn_text").classList.add("modal-active-txt");
        let chosenOption = elem
          .querySelector(".modal-idx")
          .innerText.toLowerCase();
        totalSum += Number(list[index]["sizes"][chosenOption]["add-price"]);

        price.innerText = `$` + totalSum;
        if (price.innerText.length == 2) {
          price.innerText = price.innerText + ".00";
        } else if (price.innerText.length == 4) {
          price.innerText = price.innerText + "0";
        }
      }
    });
  });
}

function chooseAdditives(listOfButtons, list, index, price) {
  listOfButtons.forEach((elem) => {
    elem.addEventListener("click", () => {
      let totalSum = Number(price.innerText.substring(1));
      if (!elem.classList.contains("modal-active")) {
        elem.classList.add("modal-active");
        elem.querySelector(".modal-idx").classList.add("modal-active-svg");
        elem.querySelector(".modal-btn_text").classList.add("modal-active-txt");
        let chosenOption =
          Number(elem.querySelector(".modal-idx").innerText) - 1;
        totalSum += Number(list[index]["additives"][chosenOption]["add-price"]);

        price.innerText = `$` + totalSum;
      } else {
        elem.classList.remove("modal-active");
        elem.querySelector(".modal-idx").classList.remove("modal-active-svg");
        elem
          .querySelector(".modal-btn_text")
          .classList.remove("modal-active-txt");
        let chosenOption =
          Number(elem.querySelector(".modal-idx").innerText) - 1;
        totalSum -= Number(list[index]["additives"][chosenOption]["add-price"]);

        price.innerText = `$` + totalSum;
      }
      if (price.innerText.length == 2) {
        price.innerText = price.innerText + ".00";
      } else if (price.innerText.length == 4) {
        price.innerText = price.innerText + "0";
      }
    });
  });
}

function createModal(type, index) {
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

  let darkBack = document.createElement("div");
  darkBack.classList.add("dark-back");
  body.appendChild(darkBack);

  let modalWrapper = document.createElement("div");
  modalWrapper.classList.add("modal-wrapper");
  darkBack.appendChild(modalWrapper);

  let modalIMG = document.createElement("img");
  modalIMG.classList.add("modal-img");
  modalIMG.src = `./assets/menu/${type}-${index + 1}.png`;
  modalWrapper.appendChild(modalIMG);

  let modalText = document.createElement("div");
  modalText.classList.add("modal-text");
  modalWrapper.appendChild(modalText);

  let modalName = document.createElement("div");
  modalName.classList.add("modal-big");
  modalName.innerText = list[index].name;
  modalText.appendChild(modalName);

  let modalDescription = document.createElement("div");
  modalDescription.classList.add("modal-mid");
  modalDescription.innerText = list[index].description;
  modalText.appendChild(modalDescription);
  modalDescription.style.marginTop = "10px";

  let sizeTitle = document.createElement("div");
  sizeTitle.classList.add("modal-mrg");
  sizeTitle.classList.add("modal-mid");
  sizeTitle.innerText = "Size";
  modalText.appendChild(sizeTitle);

  let sizeWrapper = document.createElement("div");
  sizeWrapper.classList.add("size-wrapper");
  modalText.appendChild(sizeWrapper);

  createModalBtn(sizeWrapper, list, "sizes", index, sizes);

  let additivesTitle = document.createElement("div");
  additivesTitle.classList.add("modal-mrg");
  additivesTitle.classList.add("modal-mid");
  additivesTitle.innerText = "Additives";
  modalText.appendChild(additivesTitle);

  let additivesWrapper = document.createElement("div");
  additivesWrapper.classList.add("additives-wrapper");
  modalText.appendChild(additivesWrapper);
  createModalBtn(additivesWrapper, list, "additives", index, indexes);

  let totalPrice = document.createElement("div");
  totalPrice.classList.add("total-price");
  totalPrice.classList.add("modal-mrg");
  modalText.appendChild(totalPrice);

  let totalTitle = document.createElement("div");
  totalTitle.classList.add("modal-big");
  totalTitle.innerText = "Total:";
  totalPrice.appendChild(totalTitle);

  let price = document.createElement("div");
  price.classList.add("modal-big");
  price.innerText = "$" + list[index].price;
  totalPrice.appendChild(price);

  let modalInfo = document.createElement("div");
  modalInfo.classList.add("modal-info");
  modalInfo.classList.add("modal-mrg");
  modalText.appendChild(modalInfo);

  let modalSvg = document.createElement("img");
  modalSvg.classList.add("modal-svg");
  modalSvg.src = "./assets/menu/info-empty.svg";
  modalInfo.appendChild(modalSvg);

  let infoText = document.createElement("div");
  infoText.classList.add("info-text");
  infoText.innerText =
    "The cost is not final. Download our mobile app to see the final price and place your order. Earn loyalty points and enjoy your favorite coffee with up to 20% discount.";
  modalInfo.appendChild(infoText);

  let closeBtn = document.createElement("div");
  closeBtn.classList.add("close-btn");
  closeBtn.classList.add("modal-mrg");
  closeBtn.innerText = "Close";
  modalText.appendChild(closeBtn);

  darkBack.addEventListener("click", (item) => {
    const clickOnModal = item.composedPath().includes(modalWrapper);
    if (!clickOnModal) {
      body.removeChild(darkBack);
      body.classList.remove("burger-body");
    }
  });

  closeBtn.addEventListener("click", () => {
    body.removeChild(darkBack);
    body.classList.remove("burger-body");
  });

  let listOfSizes = document.querySelectorAll(".sizes");
  chooseSize(listOfSizes, list, index, price);

  let listOfAdditives = document.querySelectorAll(".additives");
  chooseAdditives(listOfAdditives, list, index, price);
}

function createSpecificModal() {
  let elements = document.querySelectorAll(".menu-item");
  elements.forEach((elem) => {
    elem.addEventListener("click", () => {
      body.classList.add("burger-body");
      let type = document.querySelector(".active").innerText.toLowerCase();
      let index = Array.from(elements).indexOf(elem);
      createModal(type, index);
    });
  });
}

createSpecificModal();

window.addEventListener("click", () => {
  console.log(1);
}); */
