import type { Education } from "../types/portfolio";

export const education: Education[] = [
  {
    institution: "Universidad Nacional de Cuyo (UNCUYO)",
    period: { en: "2025 – Present", es: "2025 – Actualidad" },
    title: {
      en: "Bachelor's Degree in Computer Science",
      es: "Licenciatura en Ciencias de la Computación",
    },
  },
  {
    institution: "Universidad de Mendoza",
    period: { en: "2020 – 2023", es: "2020 – 2023" },
    image: "/img/degree.webp",
    title: {
      en: "Technician in Video Game Development",
      es: "Tecnicatura en Desarrollo de Videojuegos",
    },
    description: {
      en: "Graduated with a focus on game mechanics design and programming, completing a comprehensive curriculum that included software architecture, 3D modeling, and project management.",
      es: "Egresado con un enfoque en el diseño y programación de mecánicas de juego, completando un plan de estudios integral que incluyó arquitectura de software, modelado 3D y gestión de proyectos.",
    },
  },
];
