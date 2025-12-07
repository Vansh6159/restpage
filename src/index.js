import { initialcontent } from "./index2.js";
import { menu } from "./menu.js";
import { contact } from "./contact.js";
import "./style.css";

function loadHome() {
    const content = document.querySelector("#content");
    content.innerHTML = "";
    initialcontent();
}

function loadMenu() {
    const content = document.querySelector("#content");
    content.innerHTML = "";
    menu();
}

function loadContact() {
    const content = document.querySelector("#content");
    content.innerHTML = "";
    contact();
}

document.querySelector(".home").addEventListener("click", loadHome);
document.querySelector(".menu").addEventListener("click", loadMenu);
document.querySelector(".contact").addEventListener("click", loadContact);

// Load home by default
loadHome();
