// Panel de cada lenguaje: se abre bajo la cabecera al pulsar su logo y enseña dónde lo he usado y con qué librerías.
// El contenido está en ./datos/lenguajes.ts; aquí solo se dibuja y se maneja.

import { CONTEXTOS, LENGUAJES, type Contexto, type Lenguaje } from "./datos/lenguajes.js";
import { dominio, enlaceExterno, texto } from "./html.js";

const etiqueta = (donde: Contexto) => `<span class="contexto ${donde}">${CONTEXTOS[donde]}</span>`;

/** Indica si el enlace lleva a una cuenta de GitHub entera y no a un repositorio */
const esCuenta = (url: string): boolean => new URL(url).pathname.split("/").filter(Boolean).length === 1;

function htmlLenguaje(lenguaje: Lenguaje, icono: string): string {
    const usos = lenguaje.usos.map((uso) => `
        <li>
            ${etiqueta(uso.donde)}
            <h4>${texto(uso.titulo)}</h4>
            <p>${texto(uso.texto)}</p>
            ${uso.repositorio ? enlaceExterno(uso.repositorio, esCuenta(uso.repositorio) ? "Ver repositorios ↗" : "Ver repositorio ↗") : ""}
            ${uso.cuentaPrivada ? `<p class="privado">Repositorio privado de ${enlaceExterno(`https://github.com/${uso.cuentaPrivada}`, `${uso.cuentaPrivada} ↗`)}</p>` : ""}
        </li>`).join("");
    const librerias = lenguaje.librerias.map((libreria) => `
        <li>${enlaceExterno(libreria.web, `
            <strong>${texto(libreria.nombre)} <span aria-hidden="true">↗</span></strong>
            <span class="para">${texto(libreria.para)}</span>
            <span class="contextos">${libreria.donde.map(etiqueta).join("")}</span>`)}
        </li>`).join("");

    return `
        <header class="titulo-lenguaje">
            ${icono}
            <h3>${texto(lenguaje.nombre)}</h3>
            ${lenguaje.destacado ? '<span class="destacado">De lo que más he usado</span>' : ""}
            ${enlaceExterno(lenguaje.web, `${dominio(lenguaje.web)} ↗`)}
        </header>
        <div class="contenido-lenguaje desplazable" tabindex="0">
          <div class="columnas">
            <section>
                <h4 class="apartado">Dónde lo he usado</h4>
                <ul class="usos">${usos}</ul>
            </section>
            <section>
                <h4 class="apartado">Librerías y herramientas</h4>
                <ul class="librerias">${librerias}</ul>
            </section>
          </div>
        </div>`;
}

export function iniciarLenguajes(): void {
    const panel = document.querySelector<HTMLDialogElement>(".panel-lenguaje")!;
    const interior = panel.querySelector<HTMLElement>(".interior-lenguaje")!;
    const logos = [...document.querySelectorAll<HTMLAnchorElement>("[data-lenguaje]")];

    function cerrar(): void {
        panel.close();
        logos.forEach((logo) => logo.classList.remove("activo"));
    }

    for (const logo of logos) {
        const lenguaje = LENGUAJES.find(({ clave }) => clave == logo.dataset.lenguaje);
        if (!lenguaje) continue;

        logo.addEventListener("click", (evento) => {
            evento.preventDefault();
            const abierto = logo.classList.contains("activo");
            cerrar();
            if (abierto) return; // pulsar el mismo logo lo cierra
            const color = getComputedStyle(logo).getPropertyValue("--color-lenguaje");
            panel.style.setProperty("--color-lenguaje", color);
            panel.setAttribute("aria-label", lenguaje.nombre);
            interior.innerHTML = htmlLenguaje(lenguaje, logo.querySelector("svg")!.outerHTML);
            logo.classList.add("activo");
            panel.show();
        });
    }

    panel.querySelector(".cerrar")!.addEventListener("click", cerrar);
    document.addEventListener("keydown", (evento) => {
        if (evento.key == "Escape" && panel.open) cerrar();
    });

    // Pulsar fuera lo cierra, sin activar lo que haya debajo del fondo oscuro
    document.addEventListener("click", (evento) => {
        const pulsado = evento.target as Element;
        if (!panel.open || pulsado.closest(".panel-lenguaje, [data-lenguaje]")) return;
        if (pulsado.closest("main, footer")) {
            evento.preventDefault();
            evento.stopPropagation();
        }
        cerrar();
    }, true);
}
