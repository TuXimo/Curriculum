export const cv = {
  name: "Máximo Brunetti",
  email: "tuximodev@gmail.com",
  location: "Mendoza, Argentina",
  availability: { en: "Remote or hybrid", es: "Remoto o híbrido" },
  languages: [
    {
      name: { en: "Spanish", es: "Español" },
      level: { en: "Native", es: "Nativo" },
    },
    {
      name: { en: "English", es: "Inglés" },
      level: { en: "B2+ (Upper-intermediate)", es: "B2+ (Intermedio alto)" },
    },
  ],
  links: {
    linkedin: "https://www.linkedin.com/in/maximobrunetti/",
    github: "https://github.com/TuXimo/",
    gitlab: "https://gitlab.com/maxobrunetti",
    telegram: "https://t.me/maximobrunetti",
  },
  pdf: {
    en: "https://docs.google.com/document/d/1tzlmF-XBTa3AswyaSTdyuDsz2hVSmUdUXtqjB_xoFdU/export?format=pdf",
    es: "https://docs.google.com/document/d/11XbFtqlIuFjrQUJ8sPa_SRVjHPfbW32DsK1Pqgph9AQ/export?format=pdf",
  },
  title: {
    en: "Game Developer | Unity & C#",
    es: "Desarrollador de videojuegos | Unity y C#",
  },
  summary: [
    {
      en: "I specialize in gameplay programming, combat systems, and mobile game development.",
      es: "Me especializo en la programación de mecánicas de juego, sistemas de combate y desarrollo de videojuegos para móviles.",
    },
    {
      en: "I have professional experience with Unity and Unreal Engine, from implementing gameplay mechanics to optimizing animations.",
      es: "Tengo experiencia profesional en Unity y Unreal Engine, desde la implementación de mecánicas de juego hasta la optimización de animaciones.",
    },
  ],
} as const;
