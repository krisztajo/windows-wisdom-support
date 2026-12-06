import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowUpRight, Phone, HeartHandshake, MapPin, Play } from "lucide-react";
import { Button } from "@/components/ui/button";
import { pageHead, phone } from "@/components/site/content";
import { ServiceGrid, ContactBand, PromiseList } from "@/components/site/sections";
import hero from "@/assets/tech-help.png";
export const Route = createFileRoute("/")({
  head: () =>
    pageHead(
      "Informatikai segítség, emberi nyelven",
      "DigiSegéd: türelmes Windows-, telefon- és programsegítség fiataloknak és időseknek Budapesten, a Fehérvári út 125. alatt.",
    ),
  component: Index,
});
function Index() {
  return (
    <main>
      <section className="home-hero">
        <img
          className="hero-photo"
          src={hero}
          alt="Fiatal segítő türelmesen megmutatja egy idősebb hölgynek a laptop használatát"
        />
        <div className="hero-content">
          <span className="eyebrow">
            <span className="status-dot" /> TECHNIKA HELYETT MEGOLDÁSOK
          </span>
          <h1>
            DigiSegéd<span className="brand-dot">.</span>
          </h1>
          <h2>
            Elakadtál?
            <br />
            Mi segítünk.
          </h2>
          <p>
            Számítógép, telefon vagy egy makacs program?
            <br className="desktop-break" /> Nem kell egyedül megoldanod. Érthető segítség,
            <br className="desktop-break" /> türelemmel — bármelyik korosztálynak.
          </p>
          <div className="hero-actions">
            <Button asChild size="lg">
              <a href={`tel:${phone}`}>
                <Phone /> Segítséget kérek <ArrowUpRight />
              </a>
            </Button>
            <Button asChild variant="outline" size="lg">
              <Link to="/szolgaltatasok">Miben segítünk?</Link>
            </Button>
          </div>
          <PromiseList />
        </div>
        <div className="hero-note">
          <span className="note-icon">
            <HeartHandshake />
          </span>
          <div>
            <strong>Nem kell értened hozzá.</strong>
            <span>Azért vagyunk, hogy segítsünk.</span>
          </div>
        </div>
      </section>
      <div className="trust-strip">
        <span>
          <HeartHandshake /> Türelmes, személyes segítség
        </span>
        <span>
          <MapPin /> Budapest, Fehérvári út 125.
        </span>
        <span>
          <Phone /> Csak egy hívásra vagyunk
        </span>
      </div>
      <section className="section">
        <div className="section-heading">
          <div>
            <span className="eyebrow">AMIBEN SZÁMÍTHATSZ RÁNK</span>
            <h2>
              A technika bonyolult.
              <br />A segítség ne legyen az.
            </h2>
          </div>
          <p>
            Apró kérdés vagy nagy elakadás —<br />
            együtt könnyebb megtalálni a megoldást.
          </p>
        </div>
        <ServiceGrid />
      </section>
      <section className="human-section">
        <div className="human-title">
          <span className="eyebrow">MINDEN GENERÁCIÓNAK</span>
          <h2>
            Fiatal vagy? Idősebb vagy?
            <br />
            <span>
              A kérdésed számít,
              <br />
              nem a korod.
            </span>
          </h2>
        </div>
        <div className="human-copy">
          <p>
            Lehet, hogy most ismerkedsz az okostelefonnal. Lehet, hogy naponta használod a géped, de
            valami mégis kifog rajtad.
          </p>
          <p>
            Nálunk bátran kérdezhetsz. Nem szakszavakkal, hanem érthetően, lépésről lépésre
            segítünk.
          </p>
          <Link className="text-link" to="/kapcsolat">
            Ismerjük meg a problémádat <ArrowUpRight size={18} />
          </Link>
        </div>
      </section>
      <section className="learning-teaser">
        <div className="learning-icon">
          <Play />
        </div>
        <div>
          <span className="eyebrow">EGY KIS TUDÁS, NAGYOBB MAGABIZTOSSÁG</span>
          <h2>Windows segítség és hasznos videók</h2>
          <p>Ismerkedj az alapokkal, egyszerűen és érthetően.</p>
        </div>
        <Button asChild variant="outline">
          <Link to="/windows-segitseg">
            Mutasd a tippeket <ArrowUpRight />
          </Link>
        </Button>
      </section>
      <ContactBand />
    </main>
  );
}
