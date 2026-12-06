import { Monitor, Smartphone, AppWindow, ShieldCheck } from "lucide-react";
export const phone = "+36301111111";
export const phoneLabel = "+36 30 111 1111";
export const address = "1118 Budapest, Fehérvári út 125.";
export const services = [
  {
    icon: Monitor,
    title: "Windows segítség",
    text: "Lassú a gép? Nem indul a frissítés? Rendbe tesszük, és elmagyarázzuk a megoldást.",
    tag: "Számítógép és laptop",
  },
  {
    icon: Smartphone,
    title: "Telefon és tablet",
    text: "Új telefon beállítása, fotók mentése, alkalmazások és minden, ami a mindennapokhoz kell.",
    tag: "Android és iPhone",
  },
  {
    icon: AppWindow,
    title: "Programok és internet",
    text: "Levelezés, videóhívás, dokumentumok vagy egy makacs program — segítünk elindulni.",
    tag: "Hétköznapi megoldások",
  },
  {
    icon: ShieldCheck,
    title: "Biztonság és mentés",
    text: "Jelszavak, gyanús üzenetek, fontos fájlok. Segítünk biztonságban tudni az adataidat.",
    tag: "Nyugodtabb digitális élet",
  },
];
export function pageHead(title: string, description: string) {
  return {
    meta: [
      { title: `${title} | DigiSegéd` },
      { name: "description", content: description },
      { property: "og:title", content: `${title} | DigiSegéd` },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  };
}
