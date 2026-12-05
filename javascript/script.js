document.addEventListener("DOMContentLoaded", () => {
    const boton = document.getElementById("menu-toggle");
    const menu = document.getElementById("menu-principal");
    const encabezado = boton.closest(".site-header");

    function mostrarMenu(abierto) {
        menu.classList.toggle("menu-abierto", abierto);
        boton.setAttribute("aria-expanded", String(abierto));
    }

    boton.addEventListener("click", () => {
        mostrarMenu(boton.getAttribute("aria-expanded") !== "true");
    });

    encabezado.addEventListener("keydown", (evento) => {
        if (evento.key === "Escape" && boton.getAttribute("aria-expanded") === "true") {
            mostrarMenu(false);
            boton.focus();
        }
    });

    encabezado.classList.add("menu-interactivo");
    boton.hidden = false;
});
