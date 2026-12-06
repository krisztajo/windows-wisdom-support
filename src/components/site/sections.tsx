import { Link } from "@tanstack/react-router";
import { ArrowUpRight, Phone, Check, Play } from "lucide-react";
import { Button } from "@/components/ui/button";
import { services, phone, phoneLabel } from "./content";
export function ServiceGrid() {
  return (
    <div className="service-grid">
      {services.map((s, i) => (
        <Link
          to={i === 0 ? "/windows-segitseg" : "/szolgaltatasok"}
          className={`service-card tone-${i}`}
          key={s.title}
        >
          <div className="service-top">
            <span className="service-icon">
              <s.icon />
            </span>
            <ArrowUpRight size={21} />
          </div>
          <h3>{s.title}</h3>
          <p>{s.text}</p>
          <span className="service-tag">{s.tag}</span>
        </Link>
      ))}
    </div>
  );
}
export function ContactBand() {
  return (
    <section className="contact-band">
      <div>
        <span className="eyebrow">NINCS ROSSZ KÉRDÉS</span>
        <h2>Elakadtál? Beszéljük meg.</h2>
        <p>Mondd el, mi nem működik. Együtt megtaláljuk a következő lépést.</p>
      </div>
      <Button asChild size="lg">
        <a href={`tel:${phone}`}>
          <Phone /> {phoneLabel}
        </a>
      </Button>
    </section>
  );
}
export function VideoLinks() {
  return (
    <div className="video-grid">
      {[
        {
          title: "Windows, az alapoktól",
          text: "Beállítások, frissítések és a mindennapi használat.",
          query: "Windows 11 alapok magyar",
        },
        {
          title: "Biztonságban az interneten",
          text: "Jelszavak és gyanús üzenetek felismerése.",
          query: "internetes biztonság kezdőknek magyar",
        },
        {
          title: "Telefon, egyszerűen",
          text: "Hasznos tippek az okostelefonodhoz.",
          query: "okostelefon használata kezdőknek magyar",
        },
      ].map((v) => (
        <a
          className="video-item"
          href={`https://www.youtube.com/results?search_query=${encodeURIComponent(v.query)}`}
          target="_blank"
          rel="noopener noreferrer"
          key={v.title}
        >
          <div className="video-cover">
            <Play />
            <span>YouTube</span>
            <ArrowUpRight />
          </div>
          <h3>{v.title}</h3>
          <p>{v.text}</p>
          <span className="text-link">
            Videók keresése <ArrowUpRight size={16} />
          </span>
        </a>
      ))}
    </div>
  );
}
export function PromiseList() {
  return (
    <div className="promise-list">
      {["Türelmesen, érthetően", "Fiataloknak és időseknek", "A te tempódban"].map((t) => (
        <span key={t}>
          <Check size={17} />
          {t}
        </span>
      ))}
    </div>
  );
}
