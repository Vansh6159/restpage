import burgerImg from "./asset/pngtree-burger-with-floating-ingredient-png-image_13054386.png";

export function menu() {
    const contentdiv = document.querySelector("#content");
    contentdiv.innerHTML = "";   // CLEAR OLD CONTENT

    const heading = document.createElement("h1");
    heading.textContent = "Welcome to Our Menu";
    heading.classList.add("landing-title");
    contentdiv.appendChild(heading);

    const burger = document.createElement("img");
    burger.classList.add("image");
    burger.src = burgerImg;      // CORRECT
    burger.alt = "image of our burger";
    contentdiv.appendChild(burger);
}
