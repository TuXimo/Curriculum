import type { Skill } from "../types/portfolio";

export const skills: Skill[] = [
  {
    technology: "csharp",
    level: 4,
    description: {
      en: "I use C# to develop gameplay systems, including combat, enemy logic, character movement, scoring, and procedural level generation. I apply design patterns and good practices to structure maintainable code and have worked with ASP.NET and Blazor for web development.",
      es: "Utilizo C# para desarrollar sistemas de gameplay, incluyendo combate, lógica de enemigos, movimiento de personajes, puntuación y generación procedural de niveles. Aplico patrones de diseño y buenas prácticas para estructurar código mantenible y he trabajado con ASP.NET y Blazor en desarrollo web.",
    },
  },
  {
    technology: "unity",
    level: 4,
    description: {
      en: "I developed and published Tightrope Walker for Android with Unity 6, and worked on combat, animation, and UI systems for The Legend of the Kitsune. I use Unity Profiler to optimize mobile game performance and have knowledge of ShaderLab for visual effects.",
      es: "Desarrollé y publiqué Tightrope Walker para Android con Unity 6, y trabajé en sistemas de combate, animación e interfaz de usuario para The Legend of the Kitsune. Utilizo Unity Profiler para optimizar el rendimiento en móviles y tengo conocimientos de ShaderLab para efectos visuales.",
    },
  },
  {
    technology: "unrealengine",
    level: 3,
    description: {
      en: "During my internship at Xowen Studios, I worked with Unreal Engine 5 to clean up, optimize, and integrate motion capture animations recorded with Rokoko. I also have experience creating 3D environments, integrating assets, and prototyping virtual reality projects.",
      es: "Durante mi pasantía en Xowen Studios trabajé con Unreal Engine 5 para depurar, optimizar e integrar animaciones capturadas con Rokoko. También tengo experiencia creando entornos 3D, integrando recursos y prototipando proyectos de realidad virtual.",
    },
  },
  {
    technology: "git",
    level: 4,
    description: {
      en: "I use Git in independent and collaborative projects to manage code history, track changes with commits, and mark releases with tags. I have experience using GitHub and GitLab for collaboration, repository management, and project deployment.",
      es: "Utilizo Git en proyectos individuales y colaborativos para gestionar el historial del código, registrar cambios mediante commits y marcar versiones con etiquetas. Tengo experiencia con GitHub y GitLab para colaborar, gestionar repositorios y desplegar proyectos.",
    },
  },
  {
    technology: "blender",
    level: 3,
    description: {
      en: "I use Blender to model, texture, and optimize 3D assets for real-time applications, including materials and polygon reduction. I used Blender in projects such as Tightrope Walker and have experience creating animations and integrating assets into game engines.",
      es: "Utilizo Blender para modelar, texturizar y optimizar recursos 3D para aplicaciones en tiempo real, incluyendo materiales y reducción de polígonos. Usé Blender en proyectos como Tightrope Walker y tengo experiencia creando animaciones e integrando recursos en motores de videojuegos.",
    },
  },
  {
    technology: "android",
    level: 3,
    description: {
      en: "I develop mobile games for Android with Unity. I independently released Tightrope Walker on Google Play, implementing gyroscope-based controls, gameplay systems, and procedural levels. I have experience adapting gameplay and performance to mobile devices and managing the process from development to publication.",
      es: "Desarrollo videojuegos para Android con Unity. Publiqué Tightrope Walker de forma independiente en Google Play, implementando controles mediante giroscopio, sistemas de gameplay y niveles procedurales. Tengo experiencia adaptando la jugabilidad y el rendimiento a dispositivos móviles y gestionando el proceso desde el desarrollo hasta la publicación.",
    },
  },
  {
    technology: "ai",
    label: { en: "AI Tools", es: "Herramientas de IA" },
    level: 3,
    description: {
      en: "I use OpenAI Codex and Google Antigravity for AI-assisted programming, debugging, code review, and technical documentation. I incorporate coding agents into my development workflow, reviewing proposed changes and verifying their behavior before integration.",
      es: "Utilizo OpenAI Codex y Google Antigravity para programación asistida por IA, depuración, revisión de código y documentación técnica. Integro agentes de programación en mi flujo de desarrollo, revisando los cambios propuestos y verificando su comportamiento antes de incorporarlos.",
    },
  },
];
