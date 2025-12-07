import topImg from "./asset/clay-banks-1Uj0HmqQFGk-unsplash.jpg";

export function initialcontent() {
    const contentdiv = document.querySelector("#content");

    const heading = document.createElement("h1");
    heading.textContent = "Welcome to my restaurant";
    heading.classList.add("landing-title");
    contentdiv.appendChild(heading);

    const topImage = document.createElement("img");
    topImage.classList.add("image");
    topImage.src = topImg;
    contentdiv.appendChild(topImage);

    const paragraph = document.createElement("p");
    paragraph.classList.add("para");
    paragraph.textContent = "we have different variety of foods";
    contentdiv.appendChild(paragraph);
}
