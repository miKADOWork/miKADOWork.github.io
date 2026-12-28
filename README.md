# miKADOWork.github.io

Mi web personal: un proyecto para mostrar mi currículum y mi información profesional.

**Verla:** https://mikadowork.github.io/

## Qué incluye

- **Proyectos:** tarjetas con su descripción, lenguaje principal, fecha del último commit y enlace al repositorio. En los privados se puede solicitar acceso por correo.
- **Lenguajes:** al pulsar un logo se ve dónde lo he usado (trabajo, UOC, universidad, bootcamp o proyectos personales) y con qué librerías.
- **Cosas sobre mí:** panel lateral con experiencia, estudios, certificaciones e idiomas.
- **Modo claro y oscuro**, y diseño adaptado a ordenador, tableta y móvil.

## Tecnologías

HTML, CSS y TypeScript, sin frameworks. Se publica con GitHub Pages.

## Estructura

```
index.html                 página: cabecera, barra lateral, proyectos y pie
css/
  base.css                 variables (colores, medidas), tema claro/oscuro y piezas comunes
  cabecera.css             logo, ubicación, menú "Redes" y lenguajes
  barra-lateral.css        "Cosas sobre mí" y sus fichas
  detalle.css              panel que se abre al pulsar una ficha
  lenguajes.css            panel que se abre al pulsar un lenguaje
  proyectos.css            tableros y tarjetas de proyectos
  pie.css                  pie de página
src/ts/                    código fuente (TypeScript)
  main.ts                  arranca cada parte
  datos/trayectoria.ts     experiencia, estudios y certificaciones: aquí se editan
  datos/lenguajes.ts       usos y librerías de cada lenguaje: aquí se editan
  lenguajes.ts             panel de cada lenguaje
  html.ts                  ayudas para crear HTML
  trayectoria.ts           crea las fichas y sus detalles a partir de los datos
  barra-lateral.ts         abrir y cerrar la barra
  tableros.ts              proyectos de 4 en 4, por fecha del último commit
  tema.ts                  modo claro u oscuro
src/js/                    lo mismo compilado; es lo que carga la web (no se edita a mano)
```

### Cambios habituales

- **Añadir o cambiar una experiencia, un estudio o una certificación:** edita `src/ts/datos/trayectoria.ts` y compila.
- **Cambiar los usos o librerías de un lenguaje:** edita `src/ts/datos/lenguajes.ts` y compila.
- **Añadir un proyecto:** copia una tarjeta `<article class="proyecto">` en `index.html` y cambia sus datos. Se ordena sola por la fecha de su `<time datetime>`.
- **Cambiar colores o medidas comunes:** las variables están al principio de `css/base.css`.

### Compilar

Después de tocar un `.ts`, genera `src/js/` con:

```
npx tsc
```

La web usa módulos de JavaScript, así que para verla en local hay que servirla (por ejemplo, `python -m http.server`) en vez de abrir `index.html` con doble clic.

## Aviso

Este proyecto es personal y **no tiene fines comerciales**. Su diseño se inspira en la web de Amazon, pero no está afiliado a Amazon ni cuenta con su respaldo. Las marcas y los logotipos que aparecen pertenecen a sus respectivos propietarios.

## Contacto

Fernando Alaejos · [alaejos.2@protonmail.com](mailto:alaejos.2@protonmail.com) · [LinkedIn](https://www.linkedin.com/in/fernandoalaejos/)
