export const languages = {
  en: "English",
  es: "Español",
};

export const defaultLang = "en";

export const translations: Record<Lang, Record<string, Record<string, string>>> = {
  en: {
    navbar: {
      home: "Home",
      openMenu: "Open menu",
      location: "Location",
      contact: "Contact",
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
        "We specialize in the machining of turned parts using automatic CNC lathes, working from cylindrical bars of various diameters and materials. Our products are used in a wide range of sectors, including automotive, industrial machinery, and vending, among others.",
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
      description:
        "We are located in Peralta, locality that is located in the south of the Community of Navarra. Limited to the north with Falces, to the east with Marcilla, to the south with Funes and to the west with Azagra, San Adrián and Andosilla.",
    },
    contact: {
      title: "Contact",
      name: "Name",
      email: "Email",
      subject: "Subject",
      message: "Message",
      send: "Send",
    },
    footer: {
      allRightsReserved: "All rights reserved",
    },
  },
  es: {
    navbar: {
      home: "Inicio",
      openMenu: "Abrir menú",
      location: "Ubicación",
      contact: "Contacto",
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
        "Estamos especializados en el mecanizado de piezas de revolución mediante tornos CNC automáticos a partir de barras cilíndricas de distintos diámetros y materiales. Nuestros productos se aplican en diversos sectores como la automoción, la maquinaria industrial y el vending, entre otros.",
      materialsDescription: "Trabajamos con una amplia gama de materiales. Nos adaptamos a las necesidades de cada cliente para ofrecer soluciones personalizadas y eficientes.",
      material1: "Acero: F-211 (11Smn30), F-212 (11SmnPb30), F-114 (C45), F-1 (S235JR), F-125...",
      material2: "Acero inoxidable: AISI 303, AISI 304...",
      material3: "Aluminio",
      material4: "Latón",
      material5: "Plásticos técnicos: Delrin, Teflon, Nylon...",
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
      description:
        "Estamos situados en Peralta, localidad situada en la zona sur de la Comunidad Foral de Navarra. Limita al norte con Falces, al este con Marcilla, al sur con Funes y al oeste con Azagra, San Adrián y Andosilla.",
    },
    contact: {
      title: "Contacto",
      name: "Nombre",
      email: "Correo electrónico",
      subject: "Asunto",
      message: "Mensaje",
      send: "Enviar",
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
    return translation || translations[defaultLang][pageKey][key];
  };
}

type UseTranslationsType = ReturnType<typeof useTranslations>;

export function getLangFromUrl(url: URL) {
  const [, lang] = url.pathname.split("/");
  if (lang in translations) return lang as keyof typeof translations;
  return defaultLang;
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
