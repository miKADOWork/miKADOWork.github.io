// Tableros de proyectos: se muestran de 4 en 4, del commit más reciente al más antiguo.
// La fecha de cada proyecto es el atributo datetime de su <time> en index.html.

const PROYECTOS_POR_TABLERO = 4;

export function iniciarTableros(): void {
    const fechaCommit = (proyecto: HTMLElement) => proyecto.querySelector("time")!.dateTime;
    const proyectos = [...document.querySelectorAll<HTMLElement>(".proyecto")]
        .sort((a, b) => fechaCommit(b).localeCompare(fechaCommit(a)));
    proyectos.forEach((proyecto) => proyecto.parentElement!.append(proyecto)); // también en ese orden en la página

    const posicion = document.querySelector<HTMLElement>(".posicion-tablero")!;
    const anterior = document.querySelector<HTMLButtonElement>(".previous")!;
    const siguiente = document.querySelector<HTMLButtonElement>(".next")!;

    const total = Math.ceil(proyectos.length / PROYECTOS_POR_TABLERO);
    let actual = 0;

    // Muestra un tablero. Después del último vuelve al primero, y al revés
    function mostrar(numero: number): void {
        actual = (numero + total) % total;
        proyectos.forEach((proyecto, i) => {
            proyecto.hidden = Math.floor(i / PROYECTOS_POR_TABLERO) != actual;
        });
        posicion.textContent = `${actual + 1} / ${total}`;
    }

    siguiente.addEventListener("click", () => mostrar(actual + 1));
    anterior.addEventListener("click", () => mostrar(actual - 1));
    mostrar(0);

    // Con un solo tablero no hacen falta ni las flechas ni el contador
    [anterior, siguiente, posicion].forEach((elemento) => {
        elemento.hidden = total <= 1;
    });
}
