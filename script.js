const home = document.getElementById("home");
const menu = document.getElementById("menu");
const boton1 = document.getElementById("nav1");
const boton2 = document.getElementById("nav2");


boton1.addEventListener("click", () => {

    home.style.transform = "translateY(-100%)";

    menu.style.transform = "translateY(0)";
});

boton2.addEventListener("click", (e) => {
    e.preventDefault();

    home.style.transform = "translateY(0)";
    menu.style.transform = "translateY(100%)";
});
