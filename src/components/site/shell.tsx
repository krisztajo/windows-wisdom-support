import { Link, useRouterState } from "@tanstack/react-router";
import { useState } from "react";
import { ArrowUpRight, Menu, X, Phone, MousePointer2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { phone, phoneLabel, address } from "./content";
const navigation = [
  { to: "/", text: "Kezdőlap" },
  { to: "/szolgaltatasok", text: "Miben segítünk?" },
  { to: "/windows-segitseg", text: "Windows segítség" },
  { to: "/kapcsolat", text: "Kapcsolat" },
] as const;
export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  return (
    <>
      <div className="topline">
        <span>Informatikai segítség, emberi nyelven.</span>
        <a href={`tel:${phone}`}>
          <Phone size={13} /> {phoneLabel}
        </a>
      </div>
      <header className="site-header">
        <Link to="/" className="brand" onClick={() => setOpen(false)}>
          <span className="brand-symbol">
            <MousePointer2 />
          </span>
          DigiSegéd<span className="brand-dot">.</span>
        </Link>
        <nav className={open ? "navigation is-open" : "navigation"} aria-label="Főmenü">
          {navigation.map((n) => (
            <Link
              key={n.to}
              to={n.to}
              className={pathname === n.to ? "nav-link active" : "nav-link"}
              onClick={() => setOpen(false)}
            >
              {n.text}
            </Link>
          ))}
        </nav>
        <Button asChild className="header-cta">
          <a href={`tel:${phone}`}>
            Segítséget kérek <ArrowUpRight />
          </a>
        </Button>
        <Button
          variant="ghost"
          size="icon"
          className="menu-toggle"
          aria-label={open ? "Menü bezárása" : "Menü megnyitása"}
          onClick={() => setOpen(!open)}
        >
          {open ? <X /> : <Menu />}
        </Button>
      </header>
    </>
  );
}
export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="footer-main">
        <Link to="/" className="brand">
          <span className="brand-symbol">
            <MousePointer2 />
          </span>
          DigiSegéd<span className="brand-dot">.</span>
        </Link>
        <p>Egy kis segítség. Egy nagy megkönnyebbülés.</p>
        <a href={`tel:${phone}`}>{phoneLabel}</a>
      </div>
      <div className="footer-bottom">
        <span>© {new Date().getFullYear()} DigiSegéd</span>
        <span>{address}</span>
        <Link to="/kapcsolat">
          Beszéljünk! <ArrowUpRight size={14} />
        </Link>
      </div>
    </footer>
  );
}
