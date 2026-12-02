export const TAGS = {
  Astro: {
    name: "Astro",
    class: "bg-black text-white border border-white/30",
    iconName: "AstroIcon",
  },
  Tailwind: {
    name: "Tailwind CSS",
    class: "bg-[#0f172a] text-[#38bdf8] border border-[#38bdf8]/30",
    iconName: "TailwindIcon",
  },
  React: {
    name: "React",
    class: "bg-[#38bdf8] text-black border border-[#38bdf8]/30",
    iconName: "ReactIcon",
  },
  TypeScript: {
    name: "TypeScript",
    class: "bg-[#0f172a] text-[#7ab8ff] border border-[#3178c6]/50",
    iconName: "TypeScriptIcon",
  },
  CSS: {
    name: "CSS",
    class: "bg-[#264de4] text-white border border-white/30",
    iconName: "CSSIcon",
  },
  Electron: {
    name: "Electron",
    class: "bg-[#20232a] text-white border border-white/30",
    iconName: "ElectronIcon",
  },
};

export const PROJECTS_DATA = [
  {
    title: "Running Coach AI",
    description:
      "Desarrollé Running Coach AI para responder a preguntas que me hacía después de correr, como si había mantenido mejor el ritmo que en la carrera anterior o cómo organizar dos días de running a la semana para preparar una media maratón. El proyecto conecta ChatGPT con mi historial real de Garmin y permite consultar entrenamientos, comparar carreras y planificar nuevas sesiones desde una conversación. Implementé un servidor MCP remoto con TypeScript y Node.js, desplegado en Vercel. Integré la API personal de Garmin Connect en modo de solo lectura y restringí el acceso a mi cuenta de GitHub mediante OAuth 2.1 con PKCE. Para gestionar las sesiones y limitar las peticiones, utilicé Upstash Redis.",
    github: "https://github.com/JaviBarrientos17/running-coach-ai",
    image: "/projects/running-coach-ai.webp",
    tags: [TAGS.TypeScript],
  },
  {
    title: "Nexo PC",
    description:
      "Una app de escritorio para monitorizar y controlar el hardware y los componentes de tu PC de forma visual, rápida y muy intuitiva. Diseñada nativamente para Windows 10 y 11.",
    link: "https://nexo-pc-landing.vercel.app/",
    image: "/projects/nexo-pc.webp",
    tags: [TAGS.Electron, TAGS.React, TAGS.CSS],
  },
  {
    title: "All in One Toolbox",
    description:
      "Una aplicación web todo en uno para transformar, optimizar y gestionar imágenes, archivos PDF y documentos desde un único lugar. Incluye herramientas para comprimir, redimensionar, convertir y editar archivos, con una interfaz moderna, responsive y multilingüe. Diseñada para priorizar la privacidad, procesando los archivos directamente en el navegador sin necesidad de subirlos a un servidor.",
    link: "https://all-in-one-toolbox.vercel.app/",
    github: "https://github.com/JaviBarrientos17/all-in-one-toolbox",
    image: "/projects/all-in-one-toolbox.webp",
    tags: [TAGS.React, TAGS.Tailwind, TAGS.Astro],
  },
];
