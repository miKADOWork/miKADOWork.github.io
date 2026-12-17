// Barra lateral, su contenedor y la zona exterior que la cierra
const barra_lateral = document.getElementsByClassName("barra-lateral")[0] as HTMLDivElement;
const zona_cierre_barra = document.getElementsByClassName("zona-cierre-barra-lateral")[0] as HTMLDivElement;
const contenedor_barra_lateral = document.getElementsByClassName("container-barra-lateral")[0] as HTMLElement;

// Botón que despliega la barra
const boton_despliega_barra = document.getElementsByClassName("desplegador-barra-lateral")[0] as HTMLButtonElement;

// Cerramos la barra al clicar fuera de ella
zona_cierre_barra.addEventListener("click", () => {
    contenedor_barra_lateral.style.display = "none";
});

// Mostramos u ocultamos la barra al clicar el botón
boton_despliega_barra.addEventListener("click", () => {
    if (contenedor_barra_lateral.style.display == "none" || contenedor_barra_lateral.style.display == "") {
        barra_lateral.style.display = "block";
        zona_cierre_barra.style.display = "block";
        contenedor_barra_lateral.style.display = "block";
    }
    else {
        barra_lateral.style.display = "none";
        zona_cierre_barra.style.display = "none";
        contenedor_barra_lateral.style.display = "none";
    }
});

// Tableros: los proyectos se muestran de 4 en 4, del commit más reciente al más antiguo
const PROYECTOS_POR_TABLERO = 4;
const fechaCommit = (proyecto: HTMLElement) => proyecto.querySelector("time")!.dateTime;
const proyectos = [...document.querySelectorAll<HTMLElement>(".proyecto")]
    .sort((a, b) => fechaCommit(b).localeCompare(fechaCommit(a)));
proyectos.forEach((proyecto) => proyecto.parentElement!.append(proyecto));

const posicion_tablero = document.getElementsByClassName("posicion-tablero")[0] as HTMLElement;
const boton_anterior = document.getElementsByClassName("previous")[0] as HTMLButtonElement;
const boton_siguiente = document.getElementsByClassName("next")[0] as HTMLButtonElement;

const total_tableros = Math.ceil(proyectos.length / PROYECTOS_POR_TABLERO);
let tablero_actual = 0;

// Muestra un tablero. Después del último vuelve al primero, y al revés
function mostrarTablero(numero: number): void {
    tablero_actual = (numero + total_tableros) % total_tableros;
    proyectos.forEach((proyecto, i) => {
        proyecto.hidden = Math.floor(i / PROYECTOS_POR_TABLERO) != tablero_actual;
    });
    posicion_tablero.textContent = `${tablero_actual + 1} / ${total_tableros}`;
}

boton_siguiente.addEventListener("click", () => mostrarTablero(tablero_actual + 1));
boton_anterior.addEventListener("click", () => mostrarTablero(tablero_actual - 1));
mostrarTablero(0);

// Con un solo tablero no hacen falta ni las flechas ni el contador
[boton_anterior, boton_siguiente, posicion_tablero].forEach((elemento) => {
    elemento.hidden = total_tableros <= 1;
});

// Modo claro u oscuro: se recuerda para la próxima visita
const boton_tema = document.getElementsByClassName("boton-tema")[0] as HTMLButtonElement;
boton_tema.addEventListener("click", () => {
    const tema = document.documentElement.dataset.tema == "oscuro" ? "claro" : "oscuro";
    document.documentElement.dataset.tema = tema;
    localStorage.setItem("tema", tema);
});

// Panel de experiencias: se abre a la derecha de la barra lateral, con el título, la web de la empresa y el detalle
const panel_experiencias = document.getElementsByClassName("experiencias")[0] as HTMLDialogElement;
const fichas_experiencia = [...document.querySelectorAll(".ficha[data-experiencia]")] as HTMLElement[];
const detalles = [...panel_experiencias.querySelectorAll(".detalle")] as HTMLElement[];
const ANCHO_WEB = 1280; // ancho mínimo al que se dibuja la web; si el marco es más estrecho, se reduce para que quepa entera

// Ajusta la web de la experiencia visible a su marco
function encuadrarWeb() {
    detalles.forEach((detalle) => {
        if (detalle.hidden) return;
        const pantalla = detalle.querySelector(".pantalla") as HTMLElement;
        const web = pantalla.firstElementChild as HTMLIFrameElement;
        const ancho = Math.max(ANCHO_WEB, pantalla.clientWidth);
        const escala = pantalla.clientWidth / ancho;
        web.style.width = `${ancho}px`;
        web.style.height = `${pantalla.clientHeight / escala}px`;
        web.style.transform = `scale(${escala})`;
    });
}

function mostrarExperiencia(clave: string) {
    fichas_experiencia.forEach((ficha) => ficha.classList.toggle("activa", ficha.dataset.experiencia == clave));
    detalles.forEach((detalle) => {
        detalle.hidden = detalle.dataset.experiencia != clave;
        const web = detalle.querySelector("iframe") as HTMLIFrameElement;
        if (!detalle.hidden && !web.getAttribute("src")) web.src = web.dataset.src!; // solo se carga al verla
    });
    panel_experiencias.show();
    encuadrarWeb();
}

function cerrarExperiencia() {
    panel_experiencias.close();
    fichas_experiencia.forEach((ficha) => ficha.classList.remove("activa"));
}

// Al pulsar una ficha (también su logo) se abre el panel; las demás fichas siguen a mano para cambiar
fichas_experiencia.forEach((ficha) => {
    ficha.addEventListener("click", (evento) => {
        evento.preventDefault();
        mostrarExperiencia(ficha.dataset.experiencia!);
    });
});

panel_experiencias.querySelector(".cerrar")!.addEventListener("click", cerrarExperiencia);
zona_cierre_barra.addEventListener("click", cerrarExperiencia);
document.addEventListener("keydown", (evento) => {
    if (evento.key == "Escape" && panel_experiencias.open) cerrarExperiencia();
});
new ResizeObserver(encuadrarWeb).observe(panel_experiencias);
