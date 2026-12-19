export const projects = [
  {
    id: "tightrope_walker",
    category: "projects",
    featured: true,
    title: {
      en: "Tightrope Walker: Gyroscope",
      es: "Tightrope Walker: Gyroscope",
    },
    description: {
      en: "A solo Android game developed in Unity 6 and published on Google Play in August 2025. Players balance on a tightrope using their device's gyroscope.",
      es: "Videojuego para Android desarrollado en solitario con Unity 6 y publicado en Google Play en agosto de 2025. El jugador mantiene el equilibrio sobre una cuerda mediante el giroscopio del dispositivo.",
    },
    highlights: [
      {
        en: "Gyroscope-based controls and character movement.",
        es: "Controles mediante giroscopio y movimiento del personaje.",
      },
      {
        en: "Procedural level generation and scoring system.",
        es: "Generación procedural de niveles y sistema de puntuación.",
      },
      {
        en: "Full development cycle, from concept to publication.",
        es: "Ciclo de desarrollo completo, desde el concepto hasta la publicación.",
      },
    ],
    cover: {
      src: "/img/projects/tw/t4.webp",
      alt: {
        en: "First-person view of a tightrope between buildings with score and obstacles",
        es: "Vista en primera persona de una cuerda entre edificios con puntuación y obstáculos",
      },
    },
    gallery: [
      {
        src: "/img/projects/tw/t3.webp",
        alt: {
          en: "The player holds a balancing pole above a city street",
          es: "El jugador sostiene una vara de equilibrio sobre una calle de la ciudad",
        },
      },
      {
        src: "/img/projects/tw/t1.webp",
        alt: {
          en: "Main menu of Tightrope Walker with character selection",
          es: "Menú principal de Tightrope Walker con selección de personaje",
        },
      },
      {
        src: "/img/projects/tw/t2.webp",
        alt: {
          en: "Game over screen with the final score and restart options",
          es: "Pantalla de fin de partida con puntuación final y opciones para reiniciar",
        },
      },
      {
        src: "/img/projects/tw/main.webp",
        alt: {
          en: "Tightrope Walker logo with a silhouette of a person balancing",
          es: "Logo de Tightrope Walker con la silueta de una persona haciendo equilibrio",
        },
      },
    ],
    technologies: ["android", "csharp", "blender", "unity"],
    link: "https://play.google.com/store/apps/details?id=com.tuximo.tightropewalker",
  },
  {
    id: "portfolio_website",
    category: "projects",
    title: { en: "Portfolio Website", es: "Portafolio Personal" },
    description: {
      en: "A responsive bilingual portfolio built with Astro, TypeScript, and Tailwind CSS. It features static pages, interactive project galleries, and direct PDF downloads from Google Docs.",
      es: "Portfolio bilingüe con diseño adaptable, desarrollado con Astro, TypeScript y Tailwind CSS. Incluye páginas estáticas, galerías interactivas de proyectos y descargas directas en PDF desde Google Docs.",
    },
    cover: {
      src: "/img/projects/portfolio/main.webp",
      alt: {
        en: "Home page of the bilingual portfolio showing the professional profile and portrait",
        es: "Inicio del portfolio bilingüe con el perfil profesional y el retrato",
      },
    },
    gallery: [],
    technologies: ["astro", "tailwindcss", "typescript"],
    link: "https://maximobrunetti.com.ar",
  },
  {
    id: "interactive_website",
    category: "projects",
    title: { en: "Interactive Personal Website", es: "Página Web Interactiva" },
    description: {
      en: "A 3D portfolio that lets visitors explore a space-themed scene and access projects and contact information through an in-world interface. Built in Unity with Needle Engine and Three.js.",
      es: "Portfolio 3D que permite explorar una escena de temática espacial y acceder a proyectos y datos de contacto mediante una interfaz dentro del entorno. Desarrollado con Unity, Needle Engine y Three.js.",
    },
    cover: {
      src: "/img/projects/3d/m1.webp",
      alt: {
        en: "Space-themed 3D environment with an interactive portfolio menu",
        es: "Entorno 3D de temática espacial con un menú interactivo del portfolio",
      },
    },
    gallery: [],
    technologies: ["threejs", "typescript", "blender", "unity"],
    link: "https://3d.maximobrunetti.com.ar",
  },
  {
    id: "the_last_laugh",
    category: "jams",
    title: { en: "The Last Laugh", es: "La Última Risa" },
    description: {
      en: "A point-and-click detective adventure made with a team for Global Game Jam 2024. Explore a clown's home, collect clues, and solve puzzles to unravel the mystery behind his death.",
      es: "Aventura gráfica de investigación desarrollada en equipo para la Global Game Jam 2024. Explorá la casa de un payaso, reuní pistas y resolvé acertijos para descubrir qué le ocurrió.",
    },
    cover: {
      src: "/img/jams/lr/m1.webp",
      alt: {
        en: "Illustration of the detective in the rain introducing the case",
        es: "Ilustración del detective bajo la lluvia al presentar el caso",
      },
    },
    gallery: [
      {
        src: "/img/jams/lr/s1.webp",
        alt: {
          en: "A framed photograph of a clown being examined as a clue",
          es: "Una fotografía enmarcada de un payaso que se examina como pista",
        },
      },
      {
        src: "/img/jams/lr/s2.webp",
        alt: {
          en: "Pause menu with volume control over the dressing room scene",
          es: "Menú de pausa con control de volumen sobre la escena del camarín",
        },
      },
      {
        src: "/img/jams/lr/s3.webp",
        alt: {
          en: "Four-digit combination puzzle on a yellow lock",
          es: "Acertijo de combinación de cuatro dígitos en un candado amarillo",
        },
      },
    ],
    technologies: ["csharp", "unity"],
    link: "https://tinincho.itch.io/la-ultima-risa",
  },
  {
    id: "earthquake_simulator",
    category: "university",
    title: {
      en: "Earthquake Simulator (University Project)",
      es: "Simulador de Terremotos (Proyecto Universitario)",
    },
    description: {
      en: "An educational Unity simulation that uses a school earthquake scenario and a quiz to teach safe responses. Available in English, Spanish, Portuguese, and German.",
      es: "Simulador educativo en Unity que recrea un terremoto en una escuela y utiliza un cuestionario para enseñar cómo actuar. Disponible en español, inglés, portugués y alemán.",
    },
    cover: {
      src: "/img/jams/earths/m1.webp",
      alt: {
        en: "3D classroom with rows of students at desks",
        es: "Aula 3D con estudiantes sentados en filas de pupitres",
      },
    },
    gallery: [
      {
        src: "/img/jams/earths/s1.webp",
        alt: {
          en: "End of the earthquake quiz with a score of 5 out of 5",
          es: "Pantalla final del cuestionario de terremotos con puntuación de 5 sobre 5",
        },
      },
    ],
    technologies: ["csharp", "blender", "unity"],
    link: "https://tuximo.itch.io/school-earthquake-quiz",
  },
  {
    id: "bitter_surprises",
    category: "jams",
    title: { en: "Bitter Surprises", es: "Sorpresas Amargas" },
    description: {
      en: "A 2D psychological horror prototype made in three days for a game jam. Through point-and-click exploration and a child's perspective, the player uncovers a disturbing story in a pixel-art setting.",
      es: "Prototipo de terror psicológico en 2D desarrollado en tres días para una game jam. A través de la exploración de escenarios con pixel art y la perspectiva de un niño, el jugador descubre una historia inquietante.",
    },
    cover: {
      src: "/img/jams/sa/main.webp",
      alt: {
        en: "Pixel-art teddy bear with button eyes and a bow tie",
        es: "Oso de peluche en pixel art con ojos de botón y moño",
      },
    },
    gallery: [
      {
        src: "/img/jams/sa/sec.webp",
        alt: {
          en: "Pixel-art scene of a child at a desk in a dark bedroom",
          es: "Escena en pixel art de un niño frente a un escritorio en una habitación oscura",
        },
      },
    ],
    technologies: ["csharp", "unity"],
    link: "https://amrasmithandir.itch.io/sorpresas-amargas",
  },
] satisfies import("../types/portfolio").Project[];
