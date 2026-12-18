// Contenido de la barra lateral: experiencia, estudios, otra formación y certificaciones.
// Cada entrada crea su ficha en la barra y su detalle a la derecha (ver ../trayectoria.ts).
// Para añadir una, copia otra entrada y cambia los datos; el orden de la lista es el orden en la web.

/** Secciones de la barra; deben coincidir con los data-seccion de index.html */
export type Seccion = "experiencia" | "estudios" | "otra-formacion" | "certificaciones";

export interface Entrada {
    /** Identificador único, sin espacios ni acentos */
    clave: string;
    seccion: Seccion;
    /** Nombre de la empresa o centro, como sale en la ficha */
    nombre: string;
    /** Archivo del logo, dentro de Imagenes/logos-empresas/ */
    logo: string;
    /** Texto alternativo del logo */
    alt: string;
    web: string;
    /** Falso si la web no deja mostrarse dentro de otra página (cabecera X-Frame-Options) */
    webEnMarco: boolean;

    /** Líneas de la ficha, debajo del nombre, y fecha opcional en gris */
    ficha: { lineas: string[]; periodo?: string };

    detalle: {
        /** Título grande: el puesto, el estudio o la certificación */
        titulo: string;
        /** Datos cortos en columnas: [etiqueta, valor] */
        datos: [string, string][];
        /** Lista con su título (Tareas, Contenidos, Certificados...) */
        lista?: { titulo: string; elementos: string[] };
        aptitudes?: string[];
    };
}

export const TRAYECTORIA: Entrada[] = [
    // ---------- Experiencia ----------
    {
        clave: "holistic",
        seccion: "experiencia",
        nombre: "Holistic Data Solutions",
        logo: "holistic.png",
        alt: "Holistic Data Solutions",
        web: "https://holisticds.com/",
        webEnMarco: true,
        ficha: { lineas: ["Consultor BI"], periodo: "ene. 2024 – dic. 2026 · 3 años" },
        detalle: {
            titulo: "Consultor BI",
            datos: [["Jornada", "Completa"], ["Lugar", "Barcelona · Híbrido"], ["Periodo", "ene. 2024 – dic. 2026 · 3 años"]],
            aptitudes: ["SQL", "Inteligencia empresarial", "Consultoría para pequeñas empresas", "Consultoría", "Programación"],
        },
    },
    {
        clave: "gli",
        seccion: "experiencia",
        nombre: "GLI",
        logo: "GLI-logo.png",
        alt: "Gaming Laboratories International",
        web: "https://gaminglabs.com/",
        webEnMarco: true,
        ficha: { lineas: ["Test Engineer"], periodo: "feb. 2023 – sept. 2023 · 8 meses" },
        detalle: {
            titulo: "Test Engineer",
            datos: [["Jornada", "Completa"], ["Lugar", "Barcelona · Híbrido"], ["Periodo", "feb. 2023 – sept. 2023 · 8 meses"]],
            lista: {
                titulo: "Tareas",
                elementos: [
                    "Testeo funcional de hardware y software de juegos de azar en varios proyectos.",
                    "Informes para los reguladores con Microsoft Office 365, con macros en Excel.",
                    "Gestión de las incidencias con el cliente en Jira y de las propias con tickets de ServiceNow.",
                    "Pruebas a las máquinas físicas con software propio, sobre todo en Python.",
                    "Organización de los proyectos en Trello, con proactividad y cumpliendo los plazos.",
                ],
            },
            aptitudes: ["Pruebas", "Estadística", "Matemáticas"],
        },
    },
    {
        clave: "etra",
        seccion: "experiencia",
        nombre: "Etra Bonal",
        logo: "randstad.png",
        alt: "Randstad",
        web: "https://www.grupoetra.com/",
        webEnMarco: true,
        ficha: { lineas: ["Auxiliar Administrativo"], periodo: "dic. 2022 – ene. 2023 · 2 meses" },
        detalle: {
            titulo: "Auxiliar Administrativo",
            datos: [["Jornada", "Parcial"], ["Lugar", "Barcelona"], ["Periodo", "dic. 2022 – ene. 2023 · 2 meses"]],
            aptitudes: ["Estadística"],
        },
    },

    // ---------- Estudios reglados ----------
    {
        clave: "uab",
        seccion: "estudios",
        nombre: "UAB",
        logo: "uab.jpg",
        alt: "UAB",
        web: "https://www.uab.cat/",
        webEnMarco: true,
        ficha: { lineas: ["Grado en Matemáticas", "Finalizado"] },
        detalle: {
            titulo: "Grado en Matemáticas",
            datos: [["Estado", "Finalizado"], ["Periodo", "sept. 2014 – sept. 2022"], ["Mención", "Matemática Fundamental"]],
            lista: {
                titulo: "Formación destacada",
                elementos: [
                    "Análisis de datos con R: forecasting y modelos de predicción.",
                    "Uso de Python para gestionar datos.",
                    "Pensamiento abstracto y razonamiento lógico.",
                    "Mención en Matemática Fundamental, con Análisis y Teoría de Grupos, como se ve en el TFG.",
                    "Trabajo en grupo y gestión de muchas asignaturas a la vez.",
                ],
            },
            aptitudes: ["Resolución de problemas", "Formación", "Comunicación"],
        },
    },
    {
        clave: "uoc",
        seccion: "estudios",
        nombre: "UOC",
        logo: "uoc.jpg",
        alt: "UOC",
        web: "https://www.uoc.edu/",
        webEnMarco: false,
        ficha: { lineas: ["Máster en Ciencia de Datos", "Cursando actualmente"] },
        detalle: {
            titulo: "Máster en Ciencia de Datos",
            datos: [["Estado", "Cursando actualmente"], ["Inicio", "feb. 2023"], ["Modalidad", "A distancia"]],
            lista: {
                titulo: "Contenidos",
                elementos: [
                    "Creación y gestión de bases de datos, y su normalización.",
                    "Uso de MS SQL Manager.",
                    "ETL con Pentaho Data Integration (Spoon) para automatizar procesos y tratar archivos.",
                    "Redes de comunicación.",
                    "Python para la ciencia de datos.",
                ],
            },
            aptitudes: ["ETL", "Bases de datos", "R", "Python", "Programación"],
        },
    },

    // ---------- Otra formación ----------
    {
        clave: "esplai",
        seccion: "otra-formacion",
        nombre: "Fundación Esplai",
        logo: "esplai.png",
        alt: "Fundación Esplai",
        web: "https://fundacionesplai.org/",
        webEnMarco: true,
        ficha: { lineas: ["Bootcamp de Programación Full-Stack"], periodo: "oct. 2023 – dic. 2023" },
        detalle: {
            titulo: "Bootcamp de Programación Full-Stack",
            datos: [["Periodo", "oct. 2023 – dic. 2023"], ["Dedicación", "5 horas al día, de lunes a viernes"]],
            lista: {
                titulo: "Contenidos",
                elementos: [
                    "Programación orientada a objetos con Java, para el back-end.",
                    "CSS, Sass y Bootstrap para maquetar páginas.",
                    "JavaScript y TypeScript para las funcionalidades.",
                    "React.",
                    "Metodologías ágiles, compañerismo, cuestiones de género y ecologismo.",
                ],
            },
            aptitudes: ["Java", "JavaScript", "CSS", "HTML"],
        },
    },

    // ---------- Certificaciones ----------
    {
        clave: "board",
        seccion: "certificaciones",
        nombre: "Board",
        logo: "board.png",
        alt: "Board",
        web: "https://www.board.com/",
        webEnMarco: false,
        ficha: { lineas: ["Board Developer", "Level 200: Building a Planning Solution"], periodo: "jul. 2024" },
        detalle: {
            titulo: "Board Developer",
            datos: [["Fecha", "jul. 2024"], ["Certificados", "2"]],
            lista: {
                titulo: "Certificados",
                elementos: ["Board Developer Certification Exam.", "Level 200: Building a Planning Solution in Board."],
            },
        },
    },
    {
        clave: "microsoft",
        seccion: "certificaciones",
        nombre: "Microsoft",
        logo: "microsoft.png",
        alt: "Microsoft",
        web: "https://learn.microsoft.com/credentials/",
        webEnMarco: false,
        ficha: { lineas: ["Azure Data Fundamentals", "Security, Compliance, and Identity Fundamentals"], periodo: "sept. 2023" },
        detalle: {
            titulo: "Microsoft Certified",
            datos: [["Fecha", "sept. 2023"], ["Certificados", "2"]],
            lista: {
                titulo: "Certificados",
                elementos: [
                    "Microsoft Certified: Azure Data Fundamentals.",
                    "Microsoft Certified: Security, Compliance, and Identity Fundamentals.",
                ],
            },
        },
    },
];
