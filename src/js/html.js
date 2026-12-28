// Ayudas para crear HTML desde los archivos de datos.
/** Escapa un texto para meterlo en HTML */
export function texto(valor) {
    return valor.replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
}
/** Dominio de una web: "https://www.uab.cat/" → "uab.cat" */
export function dominio(web) {
    return new URL(web).hostname.replace(/^www\./, "");
}
/** Enlace que se abre en otra pestaña. El contenido ya debe ser HTML */
export function enlaceExterno(web, contenido) {
    return `<a href="${texto(web)}" target="_blank" rel="noopener">${contenido}</a>`;
}
