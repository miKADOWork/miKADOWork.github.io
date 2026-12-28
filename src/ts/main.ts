// Punto de entrada: arranca cada parte de la página.
// Los .ts de esta carpeta se compilan a src/js/ con `npx tsc` (ver README.md); la web carga src/js/main.js.

import { iniciarBarraLateral } from "./barra-lateral.js";
import { iniciarLenguajes } from "./lenguajes.js";
import { iniciarTableros } from "./tableros.js";
import { iniciarTema } from "./tema.js";
import { iniciarTrayectoria } from "./trayectoria.js";

iniciarTema();
iniciarTableros();
iniciarLenguajes();
const detalle = iniciarTrayectoria();
iniciarBarraLateral(detalle.cerrar);
