// Fichas de la barra lateral y panel de detalle de cada una.
// El contenido está en ./datos/trayectoria.ts; aquí solo se dibuja y se maneja.

import { TRAYECTORIA, type Entrada } from "./datos/trayectoria.js";

const CARPETA_LOGOS = "./Imagenes/logos-empresas/";
const ANCHO_WEB = 1280; // ancho mínimo al que se dibuja la web; si el marco es más estrecho, se reduce para que quepa entera

/** Escapa un texto para meterlo en HTML */
function texto(valor: string): string {
    return valor.replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]!);
}

/** Dominio que se enseña en la barra del navegador: "https://www.uab.cat/" → "uab.cat" */
function dominio(web: string): string {
    return new URL(web).hostname.replace(/^www\./, "");
}

function enlaceExterno(web: string, contenido: string): string {
    return `<a href="${texto(web)}" target="_blank" rel="noopener">${contenido}</a>`;
}

// ---------- Plantillas ----------

function htmlFicha(entrada: Entrada): string {
    const lineas = entrada.ficha.lineas.map((linea) => `<p>${texto(linea)}</p>`).join("");
    const periodo = entrada.ficha.periodo ? `<p class="periodo">${texto(entrada.ficha.periodo)}</p>` : "";
    return `
        <section class="ficha ficha-logo" data-detalle="${entrada.clave}" title="Ver detalle">
            ${enlaceExterno(entrada.web, `<img src="${CARPETA_LOGOS}${entrada.logo}" alt="${texto(entrada.alt)}">`)}
            <h2>${texto(entrada.nombre)}</h2>
            ${lineas}${periodo}
        </section>`;
}

/** La web en vivo o, si no deja mostrarse dentro de otra página, su logo y un enlace */
function htmlPantalla(entrada: Entrada): string {
    if (entrada.webEnMarco) {
        return `
            <div class="pantalla">
                <iframe data-src="${texto(entrada.web)}" title="Web de ${texto(entrada.nombre)}" referrerpolicy="no-referrer"
                        sandbox="allow-scripts allow-same-origin allow-popups"></iframe>
            </div>`;
    }
    return `
        <div class="pantalla sin-web">
            <img src="${CARPETA_LOGOS}${entrada.logo}" alt="">
            <p>Esta web no permite mostrarse dentro de otra página.</p>
            ${enlaceExterno(entrada.web, `Abrir ${dominio(entrada.web)} ↗`)}
        </div>`;
}

function htmlDetalle(entrada: Entrada, seccion: { nombre: string; color: string }): string {
    const { titulo, datos, lista, aptitudes } = entrada.detalle;
    const filas = datos.map(([etiqueta, valor]) => `<div><dt>${texto(etiqueta)}</dt><dd>${texto(valor)}</dd></div>`).join("");
    const htmlLista = lista
        ? `<h4>${texto(lista.titulo)}</h4>
           <ul class="lista-detalle">${lista.elementos.map((elemento) => `<li>${texto(elemento)}</li>`).join("")}</ul>`
        : "";
    const htmlAptitudes = aptitudes
        ? `<h4>Aptitudes</h4>
           <ul class="aptitudes">${aptitudes.map((aptitud) => `<li>${texto(aptitud)}</li>`).join("")}</ul>`
        : "";

    return `
        <article class="detalle" data-detalle="${entrada.clave}" style="--color-seccion: ${seccion.color}" hidden>
            <header class="titulo-detalle">
                <img src="${CARPETA_LOGOS}${entrada.logo}" alt="">
                <h3>${texto(titulo)} <span>· ${texto(entrada.nombre)}</span></h3>
                <span class="etiqueta-seccion">${texto(seccion.nombre)}</span>
            </header>
            <div class="marco">
                <div class="barra-navegador">
                    <span class="puntos" aria-hidden="true"></span>
                    <span class="url">${dominio(entrada.web)}</span>
                    ${enlaceExterno(entrada.web, "Abrir web ↗")}
                </div>
                ${htmlPantalla(entrada)}
            </div>
            <div class="info-detalle desplazable">
                <dl>${filas}</dl>
                ${htmlLista}
                ${htmlAptitudes}
            </div>
        </article>`;
}

// ---------- Comportamiento ----------

/** Dibuja las fichas y sus detalles, y devuelve cómo cerrar el detalle (lo usa la barra lateral) */
export function iniciarTrayectoria(): { cerrar: () => void } {
    const panel = document.querySelector<HTMLDialogElement>(".panel-detalle")!;

    // Cada entrada va a su sección; el nombre y el color de la sección salen del propio HTML
    for (const entrada of TRAYECTORIA) {
        const contenedor = document.querySelector<HTMLElement>(`[data-seccion="${entrada.seccion}"]`)!;
        const seccion = {
            nombre: contenedor.querySelector("h3")!.textContent!.trim(),
            color: getComputedStyle(contenedor).getPropertyValue("--color-seccion").trim(),
        };
        contenedor.insertAdjacentHTML("beforeend", htmlFicha(entrada));
        panel.insertAdjacentHTML("beforeend", htmlDetalle(entrada, seccion));
    }

    const fichas = [...document.querySelectorAll<HTMLElement>(".ficha[data-detalle]")];
    const detalles = [...panel.querySelectorAll<HTMLElement>(".detalle")];

    // Ajusta la web del detalle visible a su marco
    function encuadrarWeb(): void {
        const detalle = detalles.find((d) => !d.hidden);
        const web = detalle?.querySelector("iframe");
        if (!web) return;
        const pantalla = web.parentElement!;
        const ancho = Math.max(ANCHO_WEB, pantalla.clientWidth);
        const escala = pantalla.clientWidth / ancho;
        web.style.width = `${ancho}px`;
        web.style.height = `${pantalla.clientHeight / escala}px`;
        web.style.transform = `scale(${escala})`;
    }

    function mostrar(clave: string): void {
        fichas.forEach((ficha) => ficha.classList.toggle("activa", ficha.dataset.detalle == clave));
        detalles.forEach((detalle) => {
            detalle.hidden = detalle.dataset.detalle != clave;
            const web = detalle.querySelector("iframe");
            if (web && !detalle.hidden && !web.getAttribute("src")) web.src = web.dataset.src!; // solo se carga al verla
        });
        panel.show();
        encuadrarWeb();
    }

    function cerrar(): void {
        panel.close();
        fichas.forEach((ficha) => ficha.classList.remove("activa"));
    }

    // Al pulsar una ficha (también su logo) se abre su detalle; las demás siguen a mano para cambiar
    fichas.forEach((ficha) => {
        ficha.addEventListener("click", (evento) => {
            evento.preventDefault();
            mostrar(ficha.dataset.detalle!);
        });
    });

    panel.querySelector(".cerrar")!.addEventListener("click", cerrar); // Escape lo gestiona barra-lateral.ts
    new ResizeObserver(encuadrarWeb).observe(panel);

    return { cerrar };
}
