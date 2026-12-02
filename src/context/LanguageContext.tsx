import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from "react";

export type Language = "en" | "pt";

const copy = {
  en: {
    signatures: "Signatures",
    ourVibe: "Our Vibe",
    fullMenu: "Full Menu",
    visitUs: "Visit Us",
    order: "Your receipt",
    tagline: "Dog-friendly Coffee Shop & Fresh Fruit Bar in the Heart of Maputo.",
    carouselIntro: "Coffee, fruit & a little Maputo sunshine",
    addToReceipt: "Add to Receipt",
    browseMenu: "See the menu",
    openNow: "Open now",
    closed: "Closed",
    opensAt: "Opens",
    menuTitle: "Made for your kind of morning",
    menuDescription: "Coffee, breakfast and fresh drinks, made in the heart of Maputo.",
    search: "Search the menu",
    all: "All",
    add: "Add",
    askStaff: "Ask staff",
    receiptTitle: "Your BICA order",
    emptyReceipt: "Your receipt is still empty.",
    emptyReceiptAction: "Add a coffee or something fresh from the menu.",
    total: "Total",
    sendOrder: "Send Order via WhatsApp",
    receiptNote: "Your order opens in WhatsApp for confirmation with our team.",
    storyTitle: "Maputo never slows down. Your coffee shouldn't either.",
    storefrontTitle: "Inside Mundo's Maputo",
    hospitalityTitle: "Personal Maputo Hospitality",
    bakedTitle: "Freshly Baked & Local",
    storefrontText: "BICA's iconic Julius Nyerere walk-up window, specialty grinders and dog-friendly outdoor patio.",
    hospitalityText: "Handcrafted iced drinks, handwritten names on every cup and real community warmth.",
    bakedText: "Thick stuffed gourmet cookies, DIY croissants and local Mozambican spring water Vumba.",
    patioTitle: "Espresso Under the BICA Sign",
    patioText: "Slow mornings on Av. Julius Nyerere with specialty Bica espresso, local Vumba spring water, and our dog-friendly patio lights.",
    makeYourOwnFillings: "Make Your Own Fillings",
    dogFriendlyBadge: "100% Dog-Friendly",
    visitTitle: "Find us in Maputo",
    addressLabel: "Address",
    hoursLabel: "Opening hours",
    hours: "Hours",
    weekdays: "Mon to Fri",
    saturday: "Saturday",
    sunday: "Sunday",
    directions: "Get directions",
    rating: "Google rating",
    reviews: "149+ reviews",
    follow: "Follow BICA",
    phone: "Call BICA",
    footerLine: "Coffee, fruit and breakfast in the heart of Maputo.",
    orderCount: "items",
    close: "Close",
    menuSearchEmpty: "No menu items match that search.",
    drawerReceipt: "View receipt",
  },
  pt: {
    signatures: "Especialidades",
    ourVibe: "O nosso espaço",
    fullMenu: "Menu completo",
    visitUs: "Visite-nos",
    order: "O seu pedido",
    tagline: "Cafetaria Dog-Friendly e Bar de Sumos Naturais no Coração de Maputo.",
    carouselIntro: "Café, fruta e um pouco de sol de Maputo",
    addToReceipt: "Adicionar ao pedido",
    browseMenu: "Ver o menu",
    openNow: "Aberto agora",
    closed: "Fechado",
    opensAt: "Abre",
    menuTitle: "Feito para a sua manhã",
    menuDescription: "Café, pequeno-almoço e bebidas frescas no coração de Maputo.",
    search: "Pesquisar no menu",
    all: "Tudo",
    add: "Adicionar",
    askStaff: "Perguntar",
    receiptTitle: "O seu pedido BICA",
    emptyReceipt: "O seu pedido ainda está vazio.",
    emptyReceiptAction: "Adicione um café ou uma bebida fresca do menu.",
    total: "Total",
    sendOrder: "Enviar pedido pelo WhatsApp",
    receiptNote: "O pedido abre no WhatsApp para confirmação com a nossa equipa.",
    storyTitle: "Maputo não abranda. O seu café também não.",
    storefrontTitle: "Dentro do Mundo's Maputo",
    hospitalityTitle: "Hospitalidade pessoal de Maputo",
    bakedTitle: "Feito na hora e local",
    storefrontText: "A janela da BICA na Av. Julius Nyerere, moinhos de especialidade e um pátio dog-friendly.",
    hospitalityText: "Bebidas geladas feitas à mão, nomes escritos em cada copo e o calor da comunidade.",
    bakedText: "Cookies recheados, croissants DIY e água mineral Vumba, de Moçambique.",
    patioTitle: "Espresso Sob o Letreiro BICA",
    patioText: "Manhãs tranquilas na Av. Julius Nyerere com café de especialidade, água Vumba e o nosso espaço dog-friendly.",
    makeYourOwnFillings: "Crie a Sua",
    dogFriendlyBadge: "100% Dog-Friendly",
    visitTitle: "Estamos em Maputo",
    addressLabel: "Morada",
    hoursLabel: "Horário",
    hours: "Horário",
    weekdays: "Segunda a sexta",
    saturday: "Sábado",
    sunday: "Domingo",
    directions: "Ver direções",
    rating: "Avaliação Google",
    reviews: "Mais de 149 avaliações",
    follow: "Siga a BICA",
    phone: "Ligar para a BICA",
    footerLine: "Café, fruta e pequeno-almoço no coração de Maputo.",
    orderCount: "artigos",
    close: "Fechar",
    menuSearchEmpty: "Não encontrámos artigos com essa pesquisa.",
    drawerReceipt: "Ver pedido",
  },
} as const;

type TranslationKey = keyof typeof copy.en;

type LanguageContextValue = {
  language: Language;
  setLanguage: (language: Language) => void;
  t: (key: TranslationKey) => string;
};

const LanguageContext = createContext<LanguageContextValue | null>(null);

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguage] = useState<Language>("en");
  useEffect(() => {
    document.documentElement.lang = language;
    document.title = "BICA Maputo | Specialty Coffee & Fresh Fruit Bar";
    document.querySelector('meta[name="description"]')?.setAttribute(
      "content",
      language === "en"
        ? "Specialty coffee, fresh fruit and breakfast at BICA Maputo, 657 Av. Julius Nyerere."
        : "Café de especialidade, fruta fresca e pequeno-almoço na BICA Maputo, Av. Julius Nyerere, 657.",
    );
  }, [language]);
  const value = useMemo(
    () => ({ language, setLanguage, t: (key: TranslationKey) => copy[language][key] }),
    [language],
  );
  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) throw new Error("useLanguage must be used within LanguageProvider");
  return context;
}

export const categoryLabels: Record<Language, Record<string, string>> = {
  en: {
    "All": "All",
    "Breakfast": "BREAKFAST",
    "DIY Croissants": "DIY CROISSANTS",
    "Coffee (Hot)": "COFFEE",
    "Hot Drinks": "HOT DRINKS",
    "Cold Drinks": "COLD DRINKS",
    "Other Drinks": "OTHER DRINKS",
    "Extras": "EXTRA",
  },
  pt: {
    "All": "Tudo",
    "Breakfast": "PEQUENO-ALMOÇO",
    "DIY Croissants": "CROISSANTS DIY",
    "Coffee (Hot)": "CAFÉ",
    "Hot Drinks": "BEBIDAS QUENTES",
    "Cold Drinks": "BEBIDAS GELADAS",
    "Other Drinks": "OUTRAS BEBIDAS",
    "Extras": "EXTRA",
  },
};
