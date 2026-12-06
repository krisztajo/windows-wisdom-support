import { createFileRoute } from "@tanstack/react-router";
import { Monitor, ArrowUpRight, RefreshCw, FolderHeart, Wifi } from "lucide-react";
import { Button } from "@/components/ui/button";
import { pageHead } from "@/components/site/content";
import { VideoLinks, ContactBand } from "@/components/site/sections";
export const Route = createFileRoute("/windows-segitseg")({
  head: () =>
    pageHead(
      "Windows segítség",
      "Windows beállítások, frissítések, fájlmentés és hasznos magyar YouTube-videók. DigiSegéd: érthető számítógépes segítség.",
    ),
  component: Windows,
});
function Windows() {
  return (
    <main>
      <section className="page-intro">
        <span className="eyebrow">MAGABIZTOSABB HÉTKÖZNAPOK</span>
        <h1>
          Windows segítség.
          <br />
          <span>Lépésről lépésre.</span>
        </h1>
        <p>
          Ha a számítógéped nem azt csinálja, amit szeretnél,
          <br />
          segítünk megtalálni a megoldást.
        </p>
      </section>
      <section className="section">
        <div className="windows-topics">
          {[
            {
              icon: Monitor,
              title: "Beállítás és használat",
              text: "Kijelző, betűméret, Start menü és a kényelmes mindennapi használat.",
            },
            {
              icon: RefreshCw,
              title: "Frissítések és hibák",
              text: "Elakadt frissítés, lassú indulás vagy hibaüzenet? Nézzük meg együtt.",
            },
            {
              icon: FolderHeart,
              title: "Fájlok és fotók",
              text: "Mappák rendszerezése és fontos dokumentumok biztonsági mentése.",
            },
            {
              icon: Wifi,
              title: "Internet és levelezés",
              text: "Wi-Fi-csatlakozás, böngésző, e-mailek és videóhívások.",
            },
          ].map((t) => (
            <article key={t.title}>
              <t.icon />
              <h3>{t.title}</h3>
              <p>{t.text}</p>
            </article>
          ))}
        </div>
        <div className="official-help">
          <div>
            <h3>Hivatalos Windows-támogatás</h3>
            <p>A Microsoft magyar útmutatói egy helyen.</p>
          </div>
          <Button asChild variant="outline">
            <a
              href="https://support.microsoft.com/hu-hu/windows"
              target="_blank"
              rel="noopener noreferrer"
            >
              Microsoft segítség <ArrowUpRight />
            </a>
          </Button>
        </div>
        <div className="section-heading">
          <div>
            <span className="eyebrow">NÉZD MEG, PRÓBÁLD KI</span>
            <h2>Hasznos videók a YouTube-on</h2>
          </div>
        </div>
        <VideoLinks />
      </section>
      <ContactBand />
    </main>
  );
}
