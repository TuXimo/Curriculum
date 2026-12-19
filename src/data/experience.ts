export const experience = [
  {
    id: "xowen",
    company: "Xowen Studios",
    startDate: "2025-07",
    endDate: "2025-09",
    title: {
      en: "Animation Clean Up (Intern)",
      es: "Clean Up de Animaciones - Pasantia",
    },
    achievements: [
      {
        en: "I performed the animation cleanup and optimization process in Unreal Engine to improve the movement fidelity and project efficiency.",
        es: "Realicé el proceso de limpieza y optimización de animaciones (cleanup) en Unreal Engine para mejorar la fidelidad de los movimientos y la eficiencia del proyecto.",
      },
      {
        en: "I collaborated in integrating animations into the game engine.",
        es: "Colaboré en la integración de animaciones en el motor del juego.",
      },
    ],
  },
  {
    id: "abi_rached",
    company: "Abi Rached Studio (Independent Studio)",
    startDate: "2024-04",
    endDate: "2025-08",
    title: { en: "Unity Programmer", es: "Programador de Unity" },
    achievements: [
      {
        en: "Developed and programmed gameplay mechanics and combat systems for a hack and slash style action role-playing game.",
        es: "Desarrollo y programación de las mecánicas de jugabilidad y sistemas de combate para un videojuego de rol de acción estilo Hack and Slash.",
      },
      {
        en: "Responsible for implementing animation systems and enemy logic in Unity.",
        es: "Responsable de la implementación de sistemas de animación y lógica de enemigos en Unity.",
      },
    ],
  },
] satisfies import("../types/portfolio").Experience[];
