// Barra lateral "Cosas sobre mí": se abre y se cierra con el botón de la cabecera,
// y se cierra al pulsar fuera de ella o con Escape (que antes cierra el detalle, si está abierto).

/** alCerrar: cierra lo que hay dentro de la barra (el panel de detalle) */
export function iniciarBarraLateral(alCerrar: () => void): void {
    const contenedor = document.querySelector<HTMLElement>(".container-barra-lateral")!;
    const boton = document.querySelector<HTMLButtonElement>(".desplegador-barra-lateral")!;
    const zonaCierre = document.querySelector<HTMLElement>(".zona-cierre-barra-lateral")!;
    const detalleAbierto = () => contenedor.querySelector("dialog[open]") != null;

    function cerrar(): void {
        contenedor.classList.remove("abierta");
        alCerrar();
    }

    boton.addEventListener("click", () => {
        if (contenedor.classList.contains("abierta")) cerrar();
        else contenedor.classList.add("abierta");
    });

    zonaCierre.addEventListener("click", cerrar);

    // Escape cierra primero el detalle y, si ya no hay detalle, la barra
    document.addEventListener("keydown", (evento) => {
        if (evento.key != "Escape" || !contenedor.classList.contains("abierta")) return;
        if (detalleAbierto()) alCerrar();
        else cerrar();
    });
}
