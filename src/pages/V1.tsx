import { useState } from "react"
import { ArrowRight, Clock, Mail, MapPin, Phone, Star } from "lucide-react"
import { Logo } from "@/components/Logo"
import { MockBanner } from "@/components/MockBanner"
import { WhatsAppIcon } from "@/components/icons"
import { Gallery, GalleryFilters, type Filter } from "@/components/Gallery"
import { QuickQuote, QuoteForm, QuoteProvider } from "@/components/quote"
import { CONTACT, PROMISES, REVIEWS, SERVICES, type ServiceId } from "@/data"

/* Versión 1 · «Taller»: antracita, aluminio y naranja. */
export default function V1() {
  const [filter, setFilter] = useState<Filter>("todos")
  const goTo = (id: ServiceId) => setFilter(id)
  const main = SERVICES.filter((s) => s.main)
  const minor = SERVICES.filter((s) => !s.main)
  const [lead, ...rest] = REVIEWS

  return (
    <QuoteProvider>
      <MockBanner current={1} />

      <header className="site-header" id="top">
        <a className="brand" href="#top" aria-label="Emili Mateo, carpintería metálica. Ir al inicio">
          <Logo className="logo" title="" />
        </a>
        <nav className="main-nav" aria-label="Principal">
          <a href="#servicios">Servicios</a>
          <a href="#trabajos">Trabajos</a>
          <a href="#como-trabajo">Cómo trabajo</a>
          <a href="#contacto">Contacto</a>
        </nav>
        <a className="header-phone" href={CONTACT.phoneHref} aria-label={`Llamar al ${CONTACT.phone}`}>
          <Phone aria-hidden className="icon" />
          <span>{CONTACT.phone}</span>
        </a>
      </header>

      <main>
        <section className="hero" aria-labelledby="hero-h">
          <img className="hero-img" src="/img/hero.webp" alt="Salón luminoso con grandes ventanales de aluminio con vistas al agua" width={2000} height={1335} fetchPriority="high" />
          <div className="hero-shade" aria-hidden />
          <div className="hero-inner">
            <div className="hero-content">
              <h1 id="hero-h">Ventanas y puertas <span>bien puestas.</span></h1>
              <p className="hero-lead">Aluminio, PVC y hierro a medida en [Tu ciudad] y alrededores. Mido, fabrico e instalo yo mismo, sin intermediarios. También toldos, mamparas y verjas.</p>
            </div>
            <QuickQuote />
          </div>
        </section>

        <section className="services" id="servicios" aria-labelledby="servicios-h">
          <header className="section-head">
            <h2 id="servicios-h">Lo que hago</h2>
            <p>Sobre todo ventanas y puertas. Y todo lo que sirva para cerrar, proteger o dar sombra a tu casa.</p>
          </header>
          <div className="services-grid">
            {main.map((s) => (
              <a key={s.id} className="service" href="#trabajos" onClick={() => goTo(s.id)}>
                <img src={s.img} alt="" loading="lazy" />
                <div className="service-body">
                  <span className="service-tag">Especialidad</span>
                  <h3>{s.name}</h3>
                  <p>{s.text}</p>
                  <span className="service-link">Ver {s.name.toLowerCase()} <ArrowRight aria-hidden className="icon" /></span>
                </div>
              </a>
            ))}
            <div className="services-minor">
              {minor.map((s) => (
                <a key={s.id} className="minor" href="#trabajos" onClick={() => goTo(s.id)}>
                  <img src={s.img} alt="" loading="lazy" />
                  <div><h3>{s.name}</h3><p>{s.text}</p></div>
                </a>
              ))}
            </div>
          </div>
        </section>

        <section className="work" id="trabajos" aria-labelledby="trabajos-h">
          <header className="section-head">
            <h2 id="trabajos-h">Trabajos realizados</h2>
            <p>Una muestra de instalaciones recientes. Pulsa en una foto para verla en grande.</p>
          </header>
          <GalleryFilters value={filter} onChange={setFilter} />
          <Gallery filter={filter} />
        </section>

        <section className="why" id="como-trabajo" aria-labelledby="why-h">
          <figure className="why-photo">
            <img src="/img/sellado.webp" alt="Instalador sellando el marco de una puerta" loading="lazy" />
          </figure>
          <div className="why-copy">
            <h2 id="why-h">Hablas con quien hace el trabajo</h2>
            <p className="why-intro">El remate final marca la diferencia: sellado, nivelado y limpieza. Por eso cada trabajo lo hago yo, de la medición al último tornillo.</p>
            <dl className="why-list">
              {PROMISES.map((p) => (
                <div key={p.title}><dt>{p.title}</dt><dd>{p.text}</dd></div>
              ))}
            </dl>
          </div>
        </section>

        <section className="reviews" aria-labelledby="rev-h">
          <header className="section-head">
            <h2 id="rev-h">Lo que dicen los clientes</h2>
            <p className="note">Opiniones de ejemplo. Se sustituirán por reseñas reales de Google.</p>
          </header>
          <div className="reviews-grid">
            <blockquote className="review review--lead">
              <span className="stars" role="img" aria-label="5 de 5 estrellas">
                {Array.from({ length: 5 }, (_, i) => <Star key={i} aria-hidden fill="currentColor" strokeWidth={0} />)}
              </span>
              <p>«{lead.text}»</p>
              <footer>{lead.who} · {lead.job}</footer>
            </blockquote>
            {rest.map((r) => (
              <blockquote key={r.who} className="review">
                <p>«{r.text}»</p>
                <footer>{r.who} · {r.job}</footer>
              </blockquote>
            ))}
          </div>
        </section>

        <section className="contact" id="contacto" aria-labelledby="contacto-h">
          <div className="contact-info">
            <h2 id="contacto-h">Pide tu presupuesto</h2>
            <p>Llámame o escríbeme por WhatsApp y te respondo en el día. Si lo prefieres, rellena el formulario y te llamo yo.</p>
            <a className="contact-phone" href={CONTACT.phoneHref}>
              <span className="contact-phone-label">Teléfono</span>
              <span className="contact-phone-num">{CONTACT.phone}</span>
            </a>
            <div className="contact-buttons">
              <a className="btn btn-whatsapp" href={CONTACT.whatsapp} target="_blank" rel="noopener">
                <WhatsAppIcon className="icon" /> Escribir por WhatsApp
              </a>
              <a className="btn btn-outline-light" href={`mailto:${CONTACT.email}`}>
                <Mail aria-hidden className="icon" /> {CONTACT.email}
              </a>
            </div>
            <dl className="contact-meta">
              <div><dt><MapPin aria-hidden className="icon" />Zona</dt><dd>{CONTACT.zone}</dd></div>
              <div><dt><Clock aria-hidden className="icon" />Horario</dt><dd>{CONTACT.hours[0]}<br />{CONTACT.hours[1]}</dd></div>
            </dl>
            <div className="map" role="img" aria-label="Mapa de la zona de trabajo (pendiente)">
              <div className="map-ring map-ring--1" />
              <div className="map-ring map-ring--2" />
              <MapPin aria-hidden className="map-pin" />
              <span>Aquí irá un mapa con la zona de trabajo</span>
            </div>
          </div>
          <QuoteForm className="contact-form" />
        </section>
      </main>

      <footer className="site-footer">
        <Logo className="logo logo--footer" />
        <p>Ventanas · Puertas · Toldos · Mamparas · Verjas</p>
        <nav aria-label="Legal">
          <a href="#">Aviso legal</a>
          <a href="#">Privacidad</a>
          <a href="#">Cookies</a>
        </nav>
        <small>© 2026 Emili Mateo · NIF pendiente · Fotos de ejemplo: Freepik</small>
      </footer>

      <nav className="mobile-bar" aria-label="Contacto rápido">
        <a href={CONTACT.phoneHref} className="mb-call"><Phone aria-hidden className="icon" />Llamar</a>
        <a href={CONTACT.whatsapp} className="mb-wa" target="_blank" rel="noopener"><WhatsAppIcon className="icon" />WhatsApp</a>
        <a href="#contacto" className="mb-quote">Presupuesto</a>
      </nav>
    </QuoteProvider>
  )
}
