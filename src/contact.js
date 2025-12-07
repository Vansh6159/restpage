import phoneImg from "./asset/clay-banks-1Uj0HmqQFGk-unsplash.jpg";

export function contact() {
    const contentdiv = document.querySelector("#content");
    contentdiv.innerHTML = "";   // CLEAR OLD CONTENT

    const heading = document.createElement("h1");
    heading.textContent = "Welcome";
    heading.classList.add("landing-title");
    contentdiv.appendChild(heading);

    const phone = document.createElement("img");
    phone.classList.add("image");
    phone.src = phoneImg;        // CORRECT
    phone.alt = "image of something";
    contentdiv.appendChild(phone);
}
