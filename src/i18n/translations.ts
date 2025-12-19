export const languages = {
  en: "English",
  es: "Español",
};

export const defaultLocale = "es";

export const translations: Record<Lang, Record<string, Record<string, string>>> = {
  en: {
    layout: {
      metaDescription: "Decoletajes Resano: specialists in screw machining and CNC machining. We offer customized high-precision solutions for various industrial sectors.",
    },
    navbar: {
      home: "Home",
      openMenu: "Open menu",
      location: "Location",
      contact: "Contact",
      quality: "Quality",
      toggleTheme: "Toggle between light and dark theme",
    },
    index: {
      title1: "We are ",
      title2: "CNC bar turning",
      title3: " experts",
      definition:
        "Screw machining refers to the manufacturing of parts of revolution (screws, shafts, bolts...) by machining bar or roll material by chip removal using a cutting tool for series production",
      question: "Do you want to see it?",
      viewDemo: "View the demo",
      ourProducts: "Our products",
      ourProductsDescription:
        "We specialize in the machining of turned parts using automatic CNC lathes, working from bars of various sizes, shapes, and materials. Our products are used in a wide range of sectors, including automotive, industrial machinery, and vending, among others.",
      materialsDescription:
        "A wide range of materials is handled. Each project is approached individually to provide tailored and efficient solutions that meet the client's specific requirements.",
      material1: "Steel: F-211 (11Smn30), F-212 (11SmnPb30), F-114 (C45), F-1 (S235JR), F-125...",
      material2: "Stainless steel: AISI 303, AISI 304...",
      material3: "Aluminum",
      material4: "Brass",
      material5: "Technical plastics: Delrin, Teflon, Nylon...",
      machinesDescription:
        "We have state-of-the-art automatic CNC lathes capable of producing high-precision parts on a large scale. These machines ensure high productivity and flexibility in machining processes. Thanks to their advanced technology, we optimize production times while maintaining the highest quality. They allow for precise execution of operations such as threading, grooving, drilling, and milling, adapting to the specific needs of each project.",
      callToAction: "We are here to make your projects a reality",
      contactUs: "Contact us",
    },
    loadingScreen: {
      title: "Loading...",
    },
    demo: {
      title: "CNC lathe simulation",
      start: "Start",
    },
    fullscreenButton: {
      enterFullscreen: "Full screen",
      exitFullscreen: "Exit full screen",
    },
    location: {
      title: "Location",
      address: "B Street, 28, Polígono Industrial El Escopar",
      zipcode: "Postal code",
      city: "City: Peralta, Navarra",
    },
    contact: {
      title: "Contact",
      name: "Name",
      email: "Email",
      subject: "Subject",
      message: "Message",
      send: "Send",
      phone: "Phone",
      sendUsAnEmail: "Send us an email",
    },
    quality: {
      title: "Quality Policy",
      description: "Ensuring the highest quality is a fundamental commitment. We manage all our processes under rigorous control standards, strictly complying with regulations",
      description2: "to guarantee excellence, precision, and traceability in every piece",
    },
    footer: {
      allRightsReserved: "All rights reserved",
    },
  },
  es: {
    layout: {
      metaDescription:
        "Decoletajes Resano: especialistas en decoletaje y mecanizado CNC. Ofrecemos soluciones personalizadas de alta precisión para diversos sectores industriales.",
    },
    navbar: {
      home: "Inicio",
      openMenu: "Abrir menú",
      location: "Ubicación",
      contact: "Contacto",
      quality: "Calidad",
      toggleTheme: "Alternar entre el tema claro y oscuro",
    },
    index: {
      title1: "Somos especialistas en ",
      title2: "Decoletaje y Mecanizado CNC",
      title3: "",
      definition:
        "El decoletaje designa la fabricación de piezas de revolución (tornillos, ejes, bulones...) mecanizando material en barra o en rollo por arranque de viruta mediante una herramienta de corte y para una fabricación en serie",
      question: "¿Quieres verlo?",
      viewDemo: "Demo",
      ourProducts: "Nuestros productos",
      ourProductsDescription:
        "Estamos especializados en el mecanizado de piezas de revolución mediante tornos CNC automáticos a partir de barras de distintas medidas, formas y materiales. Nuestros productos se aplican en diversos sectores como la automoción, la maquinaria industrial y el vending, entre otros.",
      materialsDescription: "Trabajamos con una amplia gama de materiales. Nos adaptamos a las necesidades de cada cliente para ofrecer soluciones personalizadas y eficientes.",
      material1: "Acero: F-211 (11Smn30), F-212 (11SmnPb30), F-114 (C45), F-1 (S235JR), F-125...",
      material2: "Acero inoxidable: AISI 303, AISI 304...",
      material3: "Aluminio",
      material4: "Latón",
      material5: "Plásticos técnicos: Delrin, Teflón, Nylon...",
      machinesDescription:
        "Disponemos de tornos CNC automáticos de última generación, capaces de fabricar a gran escala piezas de alta precisión. Estos equipos garantizan una elevada productividad y flexibilidad en los procesos de mecanizado. Gracias a su tecnología avanzada, optimizamos tiempos de producción manteniendo la máxima calidad. Permiten ejecutar con precisión operaciones como roscado, ranurado, taladrado y fresado, adaptándose a las necesidades de cada proyecto.",
      callToAction: "Estamos aquí para hacer realidad tus proyectos",
      contactUs: "Contáctanos",
    },
    loadingScreen: {
      title: "Cargando...",
    },
    demo: {
      title: "Simulación de un torno CNC",
      start: "Comenzar",
    },
    fullscreenButton: {
      enterFullscreen: "Pantalla completa",
      exitFullscreen: "Salir del modo pantalla completa",
    },
    location: {
      title: "Ubicación",
      address: "Dirección: Polígono industrial El Escopar, Calle B, Nº 28",
      zipcode: "Código postal",
      city: "Localidad: Peralta, Navarra",
    },
    contact: {
      title: "Contacto",
      name: "Nombre",
      email: "Correo electrónico",
      subject: "Asunto",
      message: "Mensaje",
      send: "Enviar",
      phone: "Teléfono",
      sendUsAnEmail: "Envíanos un correo",
    },
    quality: {
      title: "Política de calidad",
      description:
        "Asegurar la máxima calidad es un compromiso fundamental. Gestionamos todos nuestros procesos bajo rigurosos estándares de control, cumpliendo estrictamente con la normativa",
      description2: "para garantizar la excelencia, precisión y trazabilidad en cada pieza fabricada",
    },
    footer: {
      allRightsReserved: "Todos los derechos reservados",
    },
  },
} as const;

export type Lang = keyof typeof languages;
type TranslationsType = (typeof translations)[Lang];
type PageKeys = keyof TranslationsType;
type KeyOfPage<T extends PageKeys> = keyof TranslationsType[T];

export function useTranslations(lang: Lang) {
  return function t<T extends PageKeys>(pageKey: T, key: KeyOfPage<T>): string {
    const translation = translations[lang][pageKey][key];
    if (translation === "") return "";
    return translation || translations[defaultLocale][pageKey][key];
  };
}

type UseTranslationsType = ReturnType<typeof useTranslations>;

export function getLangFromUrl(url: URL) {
  const [, lang] = url.pathname.split("/");
  if (lang in translations) return lang as keyof typeof translations;
  return defaultLocale;
}

export function useTranslationsFromUrl(url: URL): UseTranslationsType {
  const lang = getLangFromUrl(url);
  return useTranslations(lang);
}

export function getUrlWithoutLocale(url: URL): string {
  for (const locale of Object.keys(languages)) {
    if (url.pathname.startsWith(`/${locale}/`)) {
      return url.pathname.replace(`/${locale}/`, "/");
    }
  }

  return url.pathname;
}
