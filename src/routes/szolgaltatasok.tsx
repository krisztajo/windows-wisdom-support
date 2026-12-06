import { createFileRoute } from "@tanstack/react-router";
import { pageHead } from "@/components/site/content";
import { ServiceGrid, ContactBand, PromiseList } from "@/components/site/sections";
export const Route = createFileRoute("/szolgaltatasok")({
  head: () =>
    pageHead(
      "Miben segítünk?",
      "Számítógép, Windows, okostelefon, programok és adatbiztonság: személyes, érthető segítség a DigiSegédtől.",
    ),
  component: Services,
});
function Services() {
  return (
    <main>
      <section className="page-intro">
        <span className="eyebrow">DIGISEGÉD SZOLGÁLTATÁSOK</span>
        <h1>Miben segíthetünk?</h1>
        <p>
          Nem kell pontosan tudnod, mi a baj.
          <br />
          Elég, ha elmondod, hol akadtál el.
        </p>
        <PromiseList />
      </section>
      <section className="section services-page">
        <ServiceGrid />
        <div className="steps">
          <div>
            <span>01</span>
            <h3>Meséld el.</h3>
            <p>Hívj fel, és mondd el, milyen eszközzel vagy programmal van gondod.</p>
          </div>
          <div>
            <span>02</span>
            <h3>Egyeztetünk.</h3>
            <p>Megbeszéljük a problémát és a segítségnyújtás részleteit.</p>
          </div>
          <div>
            <span>03</span>
            <h3>Együtt megoldjuk.</h3>
            <p>Érthetően végigvezetünk a lépéseken, a saját tempódban.</p>
          </div>
        </div>
      </section>
      <ContactBand />
    </main>
  );
}
