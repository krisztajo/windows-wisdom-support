import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Phone, MapPin, ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { pageHead, phone, phoneLabel, address } from "@/components/site/content";
export const Route = createFileRoute("/kapcsolat")({
  head: () =>
    pageHead(
      "Kapcsolat",
      "Vedd fel a kapcsolatot a DigiSegéddel: +36 30 111 1111. Cím: 1118 Budapest, Fehérvári út 125. Útvonal és térkép.",
    ),
  component: Contact,
});
function Contact() {
  const [mapAllowed, setMapAllowed] = useState(false);
  useEffect(() => {
    const h = window.location.hostname;
    setMapAllowed(h !== "localhost" && h !== "127.0.0.1" && !h.includes("-devserver-"));
  }, []);
  const key = import.meta.env["VITE_LOVABLE_CONNECTOR_GOOGLE_MAPS_BROWSER_KEY"];
  const tracking = import.meta.env["VITE_LOVABLE_CONNECTOR_GOOGLE_MAPS_TRACKING_ID"];
  const mapsLink = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(address)}`;
  return (
    <main>
      <section className="page-intro">
        <span className="eyebrow">KEZDJÜK EGY BESZÉLGETÉSSEL</span>
        <h1>Elakadtál? Itt vagyunk.</h1>
        <p>
          Egy kérdés is elég az első lépéshez.
          <br />
          Hívj minket, és mondd el, miben segíthetünk.
        </p>
      </section>
      <section className="section contact-layout">
        <div className="contact-details">
          <span className="contact-detail-icon">
            <Phone />
          </span>
          <h2>Beszéljünk!</h2>
          <a className="big-phone" href={`tel:${phone}`}>
            {phoneLabel}
          </a>
          <p>
            Windows, telefon, programok —<br />
            kérdezz bátran, bármilyen korosztályhoz tartozol.
          </p>
          <Button asChild size="lg">
            <a href={`tel:${phone}`}>
              <Phone /> Hívom a DigiSegédet
            </a>
          </Button>
          <div className="address-block">
            <MapPin />
            <div>
              <h3>Itt találsz minket</h3>
              <p>{address}</p>
              <a className="text-link" href={mapsLink} target="_blank" rel="noopener noreferrer">
                Útvonal a Google Térképen <ArrowUpRight size={16} />
              </a>
            </div>
          </div>
        </div>
        <div className="map-container">
          {mapAllowed && key ? (
            <iframe
              title="DigiSegéd – Fehérvári út 125. térkép"
              src={`https://www.google.com/maps/embed/v1/place?key=${key}&q=${encodeURIComponent(address)}&language=hu&${tracking ? `channel=${tracking}` : ""}`}
              loading="lazy"
              referrerPolicy="strict-origin-when-cross-origin"
              allowFullScreen
            />
          ) : (
            <div className="map-unavailable">
              <MapPin size={40} />
              <h3>Fehérvári út 125.</h3>
              <p>1118 Budapest</p>
              <Button asChild variant="outline">
                <a href={mapsLink} target="_blank" rel="noopener noreferrer">
                  Térkép megnyitása <ArrowUpRight />
                </a>
              </Button>
            </div>
          )}
        </div>
      </section>
    </main>
  );
}
