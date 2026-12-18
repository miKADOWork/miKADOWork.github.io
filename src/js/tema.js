// Modo claro u oscuro: se guarda en <html data-tema="..."> y en localStorage para la próxima visita.
// El script del <head> de index.html lo recupera antes de pintar la página, para que no parpadee.
export function iniciarTema() {
    const boton = document.querySelector(".boton-tema");
    boton.addEventListener("click", () => {
        const tema = document.documentElement.dataset.tema == "oscuro" ? "claro" : "oscuro";
        document.documentElement.dataset.tema = tema;
        localStorage.setItem("tema", tema);
    });
}
