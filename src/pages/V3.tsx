import { useState } from "react"
import { Clock, Mail, MapPin, Phone } from "lucide-react"
import { Logo } from "@/components/Logo"
import { MockBanner } from "@/components/MockBanner"
import { WhatsAppIcon } from "@/components/icons"
import { Gallery, GalleryFilters, type Filter } from "@/components/Gallery"
import { QuoteForm, QuoteProvider } from "@/components/quote"
import { Button } from "@/components/ui/button"
import { CONTACT, PROMISES, REVIEWS, SERVICES } from "@/data"

/* Versión 3 · «Sencilla»: clara, tranquila, una sola columna. */
export default function V3() {
  const [filter, setFilter] = useState<Filter>("todos")

  return (
    <QuoteProvider>
      <MockBanner current={3} />

      <header className="site-header" id="top">
        <a className="brand" href="#top" aria-label="Emili Mateo, carpintería metálica. Ir al inicio">
          <Logo className="logo" title="" />
        </a>
        <nav className="main-nav" aria-label="Principal">
          <a href="#servicios">Servicios</a>
          <a href="#trabajos">Trabajos</a>
          <a href="#contacto">Contacto</a>
        </nav>
        <Button asChild variant="outline" className="header-call">
          <a href={CONTACT.phoneHref} aria-label={`Llamar al ${CONTACT.phone}`}><Phone aria-hidden /> <span>{CONTACT.phone}</span></a>
        </Button>
      </header>

      <main>
        <section className="hero" aria-labelledby="hero-h">
          <h1 id="hero-h">Ventanas y puertas a medida, instaladas por quien las fabrica.</h1>
          <p className="lead">Carpintería metálica en [Tu ciudad] y alrededores. También toldos, mamparas y verjas. Presupuesto sin compromiso.</p>
          <div className="actions">
            <Button asChild size="lg"><a href="#contacto">Pedir presupuesto</a></Button>
            <Button asChild size="lg" variant="outline"><a href={CONTACT.phoneHref}><Phone aria-hidden /> Llamar al {CONTACT.phone}</a></Button>
          </div>
          <img className="hero-img" src="/img/ventana-panoramica.webp" alt="Ventanal panorámico de aluminio de suelo a techo" fetchPriority="high" />
        </section>

        <section id="servicios" aria-labelledby="servicios-h">
          <h2 id="servicios-h">Servicios</h2>
          <ul className="service-list">
            {SERVICES.map((s) => (
              <li key={s.id}>
                <img src={s.img} alt="" loading="lazy" />
                <div>
                  <h3>{s.name}</h3>
                  <p>{s.text}</p>
                </div>
                <a href="#trabajos" onClick={() => setFilter(s.id)} aria-label={`Ver trabajos de ${s.name.toLowerCase()}`}>Ver trabajos</a>
              </li>
            ))}
          </ul>
        </section>

        <section id="trabajos" aria-labelledby="trabajos-h">
          <h2 id="trabajos-h">Trabajos</h2>
          <GalleryFilters value={filter} onChange={setFilter} />
          <Gallery filter={filter} className="gallery--simple" />
        </section>

        <section id="como-trabajo" aria-labelledby="why-h">
          <h2 id="why-h">Cómo trabajo</h2>
          <dl className="promises">
            {PROMISES.map((p) => (
              <div key={p.title}><dt>{p.title}</dt><dd>{p.text}</dd></div>
            ))}
          </dl>
        </section>

        <section aria-labelledby="rev-h">
          <h2 id="rev-h">Opiniones</h2>
          <div className="quotes">
            {REVIEWS.map((r) => (
              <blockquote key={r.who}>
                <p>{r.text}</p>
                <footer>{r.who} · {r.job}</footer>
              </blockquote>
            ))}
          </div>
          <p className="note">Opiniones de ejemplo. Se sustituirán por reseñas reales de Google.</p>
        </section>

        <section id="contacto" className="contact" aria-labelledby="contacto-h">
          <div className="contact-info">
            <h2 id="contacto-h">Contacto</h2>
            <p>La forma más rápida es llamar. Si no puedo coger el teléfono, te devuelvo la llamada en el día.</p>
            <a className="phone" href={CONTACT.phoneHref}>{CONTACT.phone}</a>
            <ul className="contact-lines">
              <li><WhatsAppIcon className="icon" /><a href={CONTACT.whatsapp} target="_blank" rel="noopener">Escribir por WhatsApp</a></li>
              <li><Mail aria-hidden className="icon" /><a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a></li>
              <li><MapPin aria-hidden className="icon" /><span>{CONTACT.zone}</span></li>
              <li><Clock aria-hidden className="icon" /><span>{CONTACT.hours[0]}. {CONTACT.hours[1]}.</span></li>
            </ul>
          </div>
          <QuoteForm className="contact-form" title="Pide presupuesto" />
        </section>
      </main>

      <footer className="site-footer">
        <Logo className="logo logo--footer" />
        <nav aria-label="Legal">
          <a href="#">Aviso legal</a>
          <a href="#">Privacidad</a>
          <a href="#">Cookies</a>
        </nav>
        <small>© 2026 Emili Mateo · NIF pendiente · Fotos de ejemplo: Freepik</small>
      </footer>

      <nav className="mobile-bar" aria-label="Contacto rápido">
        <a href={CONTACT.phoneHref}><Phone aria-hidden className="icon" />Llamar</a>
        <a href="#contacto">Presupuesto</a>
      </nav>
    </QuoteProvider>
  )
}
