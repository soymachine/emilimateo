import { useEffect, useRef, useState } from "react"
import { ArrowDown, ArrowLeft, ArrowRight, Clock, Mail, MapPin, Phone, Star } from "lucide-react"
import { Logo } from "@/components/Logo"
import { MockBanner } from "@/components/MockBanner"
import { WhatsAppIcon } from "@/components/icons"
import { Gallery, GalleryFilters, type Filter } from "@/components/Gallery"
import { QuickQuote, QuoteForm, QuoteProvider } from "@/components/quote"
import { Button } from "@/components/ui/button"
import { CONTACT, PROMISES, REVIEWS, SERVICES, type ServiceId } from "@/data"

/** Progreso de scroll (0→1) de un bloque alto, escrito en la variable CSS --p. */
function useScrollProgress<T extends HTMLElement>() {
  const ref = useRef<T>(null)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) {
      el.style.setProperty("--p", "1")
      return
    }
    let raf = 0
    const update = () => {
      raf = 0
      const r = el.getBoundingClientRect()
      const run = r.height - innerHeight
      const p = run > 0 ? Math.min(1, Math.max(0, -r.top / run)) : 1
      el.style.setProperty("--p", p.toFixed(4))
    }
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(update) }
    update()
    addEventListener("scroll", onScroll, { passive: true })
    addEventListener("resize", onScroll)
    return () => {
      removeEventListener("scroll", onScroll)
      removeEventListener("resize", onScroll)
      cancelAnimationFrame(raf)
    }
  }, [])
  return ref
}

/* Versión 2 · «Espectacular»: oscura, cinematográfica, a pantalla completa. */
export default function V2() {
  const [filter, setFilter] = useState<Filter>("todos")
  const [solid, setSolid] = useState(false)
  const hero = useScrollProgress<HTMLElement>()
  const strip = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const onScroll = () => setSolid(scrollY > innerHeight * 0.9)
    onScroll()
    addEventListener("scroll", onScroll, { passive: true })
    return () => removeEventListener("scroll", onScroll)
  }, [])

  const goTo = (id: ServiceId) => setFilter(id)
  const slide = (d: number) => {
    const g = strip.current?.querySelector<HTMLElement>(".gallery")
    g?.scrollBy({ left: d * g.clientWidth * 0.8, behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" })
  }
  const [lead, ...rest] = REVIEWS

  return (
    <QuoteProvider>
      <MockBanner current={2} />

      <header className="site-header" data-solid={solid || undefined} id="top">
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
        {/* Portada: una ventana corredera que se abre al bajar */}
        <section className="hero" ref={hero} aria-labelledby="hero-h">
          <div className="hero-stage">
            <h1 id="hero-h" className="hero-title">
              <span className="ht-1">Abre tu casa</span>
              <span className="ht-2">a la luz.</span>
            </h1>
            <div className="window" aria-hidden>
              <img src="/img/hero.webp" alt="" width={2000} height={1335} fetchPriority="high" />
              <div className="window-shade" />
              <div className="pane pane--l" />
              <div className="pane pane--r" />
            </div>
            <div className="hero-copy">
              <p className="hero-lead">Ventanas y puertas de aluminio, PVC y hierro a medida en [Tu ciudad]. Mido, fabrico e instalo yo mismo. También toldos, mamparas y verjas.</p>
              <div className="hero-cta">
                <Button asChild size="lg"><a href="#presupuesto">Pedir presupuesto <ArrowRight data-icon="inline-end" /></a></Button>
                <a className="hero-call" href={CONTACT.phoneHref}><Phone aria-hidden className="icon" /> {CONTACT.phone}</a>
              </div>
            </div>
            <p className="hero-hint" aria-hidden><ArrowDown className="icon" /> Baja para abrir</p>
          </div>
        </section>

        <section className="quick-band" id="presupuesto" aria-label="Presupuesto rápido">
          <QuickQuote className="quick--bar" title="Presupuesto en un minuto" lead="Elige el trabajo, deja tu teléfono y te llamo hoy." cta="Quiero que me llames" />
        </section>

        {/* Servicios: paneles a pantalla completa que se apilan */}
        <section className="services" id="servicios" aria-labelledby="servicios-h">
          <header className="section-head">
            <h2 id="servicios-h">Lo que hago</h2>
            <p>Ventanas y puertas, sobre todo. Y todo lo que cierra, protege o da sombra a una casa.</p>
          </header>
          <div className="panels">
            {SERVICES.map((s) => (
              <article key={s.id} className="panel" data-main={s.main || undefined}>
                <img src={s.img} alt="" loading="lazy" />
                <div className="panel-body">
                  {s.main && <span className="panel-tag">Especialidad</span>}
                  <h3>{s.name}</h3>
                  <p>{s.text}</p>
                  <a className="panel-link" href="#trabajos" onClick={() => goTo(s.id)}>
                    Ver trabajos de {s.name.toLowerCase()} <ArrowRight aria-hidden className="icon" />
                  </a>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* Trabajos: tira horizontal */}
        <section className="work" id="trabajos" aria-labelledby="trabajos-h">
          <header className="section-head section-head--row">
            <div>
              <h2 id="trabajos-h">Trabajos realizados</h2>
              <p>Desliza para ver más. Pulsa una foto para verla en grande.</p>
            </div>
            <div className="strip-nav">
              <Button variant="outline" size="icon-lg" onClick={() => slide(-1)} aria-label="Ver trabajos anteriores"><ArrowLeft /></Button>
              <Button variant="outline" size="icon-lg" onClick={() => slide(1)} aria-label="Ver más trabajos"><ArrowRight /></Button>
            </div>
          </header>
          <GalleryFilters value={filter} onChange={setFilter} />
          <div ref={strip}>
            <Gallery filter={filter} className="gallery--strip" />
          </div>
        </section>

        {/* Cómo trabajo */}
        <section className="why" id="como-trabajo" aria-labelledby="why-h">
          <div className="why-media">
            <img src="/img/sellado.webp" alt="Instalador sellando el marco de una puerta" loading="lazy" />
          </div>
          <div className="why-copy">
            <h2 id="why-h">De la medición al último tornillo, <em>lo hago yo.</em></h2>
            <p className="why-intro">El remate final marca la diferencia: sellado, nivelado y limpieza. Hablas con quien hace el trabajo, siempre.</p>
          </div>
          <dl className="why-list">
            {PROMISES.map((p) => (
              <div key={p.title}><dt>{p.title}</dt><dd>{p.text}</dd></div>
            ))}
          </dl>
        </section>

        {/* Opiniones */}
        <section className="reviews" aria-labelledby="rev-h">
          <h2 id="rev-h" className="sr-only">Lo que dicen los clientes</h2>
          <blockquote className="review-lead">
            <span className="stars" role="img" aria-label="5 de 5 estrellas">
              {Array.from({ length: 5 }, (_, i) => <Star key={i} aria-hidden fill="currentColor" strokeWidth={0} />)}
            </span>
            <p>«{lead.text}»</p>
            <footer>{lead.who} · {lead.job}</footer>
          </blockquote>
          <div className="review-more">
            {rest.map((r) => (
              <blockquote key={r.who}>
                <p>«{r.text}»</p>
                <footer>{r.who} · {r.job}</footer>
              </blockquote>
            ))}
          </div>
          <p className="note">Opiniones de ejemplo. Se sustituirán por reseñas reales de Google.</p>
        </section>

        {/* Contacto */}
        <section className="contact" id="contacto" aria-labelledby="contacto-h">
          <div className="contact-call">
            <h2 id="contacto-h">¿Hablamos?</h2>
            <a className="big-phone" href={CONTACT.phoneHref} aria-label={`Llamar al ${CONTACT.phone}`}>
              <Phone aria-hidden className="big-phone-icon" />
              <span>{CONTACT.phone}</span>
            </a>
            <div className="contact-buttons">
              <Button asChild size="lg" className="btn-wa">
                <a href={CONTACT.whatsapp} target="_blank" rel="noopener"><WhatsAppIcon className="icon" /> Escribir por WhatsApp</a>
              </Button>
              <Button asChild size="lg" variant="outline">
                <a href={`mailto:${CONTACT.email}`}><Mail aria-hidden /> {CONTACT.email}</a>
              </Button>
            </div>
          </div>
          <div className="contact-grid">
            <dl className="contact-meta">
              <div><dt><MapPin aria-hidden className="icon" />Zona</dt><dd>{CONTACT.zone}</dd></div>
              <div><dt><Clock aria-hidden className="icon" />Horario</dt><dd>{CONTACT.hours[0]}<br />{CONTACT.hours[1]}</dd></div>
              <div><dt>Respuesta</dt><dd>Te contesto en el día. Si me pillas instalando, te llamo al acabar.</dd></div>
            </dl>
            <QuoteForm className="contact-form" />
          </div>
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
        <a href="#presupuesto" className="mb-quote">Presupuesto</a>
      </nav>
    </QuoteProvider>
  )
}
