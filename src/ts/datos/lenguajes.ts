// Contenido del panel que se abre al pulsar un lenguaje de la cabecera (ver ../lenguajes.ts).
// La clave debe coincidir con el data-lenguaje de su logo en index.html; de ahí salen también el icono y el color.
// Un logo sin entrada aquí se queda como un enlace normal a su web.

/** Dónde se ha usado: cada uno tiene su etiqueta en CONTEXTOS */
export type Contexto = "trabajo" | "uoc" | "uni" | "bootcamp" | "personal";

export const CONTEXTOS: Record<Contexto, string> = {
    trabajo: "Trabajo",
    uoc: "UOC",
    uni: "Universidad (UAB)",
    bootcamp: "Bootcamp",
    personal: "Proyecto personal",
};

export interface Lenguaje {
    clave: string;
    nombre: string;
    /** Web oficial */
    web: string;
    /** De lo que más ha usado: lo indica una etiqueta en el panel */
    destacado?: boolean;
    usos: {
        donde: Contexto;
        titulo: string;
        texto: string;
        /** Repositorio público, si lo hay */
        repositorio?: string;
        /** Si el repositorio es privado, la cuenta de GitHub en la que está */
        cuentaPrivada?: string;
    }[];
    /** Librerías y herramientas, con su web oficial */
    librerias: { nombre: string; web: string; para: string; donde: Contexto[] }[];
}

const GITHUB = "https://github.com/miKADOWork/";
const CUENTA_UOC = "Fernando1996UOC"; // mi otra cuenta de GitHub, para las prácticas del máster

export const LENGUAJES: Lenguaje[] = [
    {
        clave: "sql",
        nombre: "SQL",
        web: "https://www.postgresql.org/docs/current/sql.html",
        destacado: true,
        usos: [
            { donde: "trabajo", titulo: "Holistic Data Solutions", texto: "Consulta y tratamiento de datos con SQL, desde DBeaver." },
            { donde: "uoc", titulo: "Máster en Ciencia de Datos", texto: "Diseño, creación y normalización de bases de datos." },
            { donde: "personal", titulo: "C-lingo", texto: "Base de datos PostgreSQL del gestor de proyectos y tareas; la primera versión usaba SQLite." },
        ],
        librerias: [
            { nombre: "DBeaver", web: "https://dbeaver.io/", para: "Consultas y exploración de datos", donde: ["trabajo"] },
            { nombre: "PostgreSQL", web: "https://www.postgresql.org/", para: "Base de datos", donde: ["personal"] },
            { nombre: "SQLite", web: "https://www.sqlite.org/", para: "Base de datos en un archivo", donde: ["personal"] },
        ],
    },
    {
        clave: "python",
        nombre: "Python",
        web: "https://www.python.org/",
        destacado: true,
        usos: [
            { donde: "trabajo", titulo: "GLI", texto: "Pruebas en máquinas físicas con software propio, principalmente en Python." },
            { donde: "uoc", titulo: "Programación para la ciencia de datos", texto: "Limpieza, análisis y visualización de datos.", repositorio: GITHUB + "UOC-ProgramacioCienciaDades" },
            { donde: "uoc", titulo: "Tipología de los datos: LaLiga", texto: "Web scraping con Selenium y varios navegadores en paralelo, en pareja.", cuentaPrivada: CUENTA_UOC },
            { donde: "uoc", titulo: "Tipología de los datos: Wikimedia", texto: "Comparación de metadatos de imágenes con una API, Requests y Pillow, en pareja.", cuentaPrivada: CUENTA_UOC },
            { donde: "uoc", titulo: "Aprendizaje automático", texto: "Nociones básicas de modelos de clasificación supervisada." },
            { donde: "uni", titulo: "Grado en Matemáticas", texto: "Gestión de datos." },
            { donde: "personal", titulo: "C-lingo", texto: "Servidor y API REST de un gestor de proyectos y tareas." },
        ],
        librerias: [
            { nombre: "pandas", web: "https://pandas.pydata.org/", para: "Tablas y limpieza de datos", donde: ["uoc"] },
            { nombre: "NumPy", web: "https://numpy.org/", para: "Cálculo numérico", donde: ["uoc"] },
            { nombre: "Matplotlib", web: "https://matplotlib.org/", para: "Gráficos", donde: ["uoc"] },
            { nombre: "seaborn", web: "https://seaborn.pydata.org/", para: "Gráficos estadísticos", donde: ["uoc"] },
            { nombre: "scikit-learn", web: "https://scikit-learn.org/", para: "Aprendizaje automático (nociones básicas)", donde: ["uoc"] },
            { nombre: "Selenium", web: "https://www.selenium.dev/", para: "Web scraping", donde: ["uoc"] },
            { nombre: "Requests", web: "https://requests.readthedocs.io/", para: "Peticiones a API", donde: ["uoc"] },
            { nombre: "Pillow", web: "https://python-pillow.github.io/", para: "Imágenes y sus metadatos", donde: ["uoc"] },
            { nombre: "Psycopg", web: "https://www.psycopg.org/", para: "Conexión con PostgreSQL", donde: ["personal"] },
        ],
    },
    {
        clave: "n8n",
        nombre: "n8n",
        web: "https://n8n.io/",
        destacado: true,
        usos: [
            { donde: "trabajo", titulo: "Holistic Data Solutions", texto: "Automatización de procesos de trabajo con n8n y monday.com." },
        ],
        librerias: [
            { nombre: "n8n", web: "https://n8n.io/", para: "Flujos de automatización", donde: ["trabajo"] },
            { nombre: "monday.com", web: "https://monday.com/", para: "Gestión del trabajo", donde: ["trabajo"] },
        ],
    },
    {
        clave: "git",
        nombre: "Git y GitHub",
        web: "https://git-scm.com/",
        destacado: true,
        usos: [
            { donde: "personal", titulo: "Mis proyectos", texto: "Control de versiones con Git: historial de cambios, commits y repositorios en GitHub.", repositorio: "https://github.com/miKADOWork?tab=repositories" },
            { donde: "personal", titulo: "Esta web", texto: "Publicada con GitHub Pages: se actualiza sola con cada push.", repositorio: GITHUB + "miKADOWork.github.io" },
            { donde: "bootcamp", titulo: "SigmaGym", texto: "Trabajo en equipo con una rama por persona: merges a la rama principal y resolución de conflictos.", repositorio: GITHUB + "SigmaGym" },
            { donde: "uoc", titulo: "Prácticas del máster", texto: "Repositorios de las prácticas, también compartidos cuando son en pareja.", repositorio: `https://github.com/${CUENTA_UOC}` },
        ],
        librerias: [
            { nombre: "Git", web: "https://git-scm.com/", para: "Control de versiones: commits, ramas y merges", donde: ["personal", "bootcamp", "uoc"] },
            { nombre: "GitHub", web: "https://github.com/", para: "Repositorios y trabajo en equipo", donde: ["personal", "bootcamp", "uoc"] },
            { nombre: "GitHub Pages", web: "https://pages.github.com/", para: "Publicación de webs", donde: ["personal"] },
        ],
    },
    {
        clave: "java",
        nombre: "Java",
        web: "https://dev.java/",
        usos: [
            { donde: "bootcamp", titulo: "SigmaGym", texto: "Proyecto final en equipo. Trabajé sobre todo en el back-end: la API REST y el acceso a la base de datos.", repositorio: GITHUB + "SigmaGym" },
            { donde: "bootcamp", titulo: "Ejercicios de Java", texto: "Programación orientada a objetos y ventanas con Swing, como un Hundir la flota.", repositorio: GITHUB + "EjerciciosIntroductoriosJava" },
            { donde: "uni", titulo: "Space Invaders", texto: "Mi versión del juego clásico, como práctica." },
        ],
        librerias: [
            { nombre: "Spring Boot", web: "https://spring.io/projects/spring-boot", para: "API REST", donde: ["bootcamp"] },
            { nombre: "Spring Data JPA", web: "https://spring.io/projects/spring-data-jpa", para: "Acceso a la base de datos", donde: ["bootcamp"] },
            { nombre: "Lombok", web: "https://projectlombok.org/", para: "Menos código repetido", donde: ["bootcamp"] },
            { nombre: "Swing", web: "https://docs.oracle.com/javase/tutorial/uiswing/", para: "Interfaces de escritorio", donde: ["bootcamp"] },
        ],
    },
    {
        clave: "javascript",
        nombre: "JavaScript",
        web: "https://developer.mozilla.org/es/docs/Web/JavaScript",
        usos: [
            { donde: "uoc", titulo: "Visualización de datos", texto: "Gráficos interactivos sobre la brecha salarial en España.", repositorio: `https://github.com/${CUENTA_UOC}/PR2-Visualitzacio-Dades-UOC` },
            { donde: "bootcamp", titulo: "Fundación Esplai", texto: "Funcionalidades del front-end." },
            { donde: "personal", titulo: "C-lingo", texto: "Interfaz del gestor de proyectos y tareas, sin frameworks." },
        ],
        librerias: [
            { nombre: "D3.js", web: "https://d3js.org/", para: "Visualización de datos", donde: ["uoc"] },
        ],
    },
    {
        clave: "typescript",
        nombre: "TypeScript",
        web: "https://www.typescriptlang.org/",
        usos: [
            { donde: "bootcamp", titulo: "Fundación Esplai", texto: "Funcionalidades del front-end." },
            { donde: "personal", titulo: "Esta web", texto: "Los paneles, los tableros y el modo oscuro.", repositorio: GITHUB + "miKADOWork.github.io" },
        ],
        librerias: [
            { nombre: "React", web: "https://react.dev/", para: "Interfaces por componentes", donde: ["bootcamp"] },
        ],
    },
    {
        clave: "r",
        nombre: "R",
        web: "https://www.r-project.org/",
        usos: [
            { donde: "uni", titulo: "Grado en Matemáticas", texto: "Análisis de datos, series temporales y modelos de predicción." },
            { donde: "uoc", titulo: "Máster en Ciencia de Datos", texto: "Tratamiento y análisis de datos." },
        ],
        librerias: [
            { nombre: "RStudio", web: "https://posit.co/products/open-source/rstudio", para: "Entorno de trabajo", donde: ["uni", "uoc"] },
        ],
    },
    {
        clave: "css",
        nombre: "CSS",
        web: "https://developer.mozilla.org/es/docs/Web/CSS",
        usos: [
            { donde: "bootcamp", titulo: "Prácticas de HTML y CSS", texto: "Maquetación, diseño adaptable y clones de páginas.", repositorio: GITHUB + "Bootcamp_Esplai_HTML_CSS" },
            { donde: "personal", titulo: "Esta web", texto: "Diseño propio, sin frameworks.", repositorio: GITHUB + "miKADOWork.github.io" },
        ],
        librerias: [
            { nombre: "Sass", web: "https://sass-lang.com/", para: "Estilos con variables y anidado", donde: ["bootcamp"] },
            { nombre: "Bootstrap", web: "https://getbootstrap.com/", para: "Componentes y rejilla", donde: ["bootcamp"] },
        ],
    },
];
