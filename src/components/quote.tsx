import { createContext, useContext, useId, useState, type FormEvent, type ReactNode } from "react"
import { ArrowRight, Camera } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Checkbox } from "@/components/ui/checkbox"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { CONTACT, JOB_TYPES } from "@/data"
import { cn } from "@/lib/utils"

/* ------------------------------------------------------------------
   Estado compartido: el presupuesto rápido de la portada rellena el
   formulario completo y lleva al visitante hasta él.
   ------------------------------------------------------------------ */
type Prefill = { tipo: string; telefono: string; n: number }
const QuoteCtx = createContext<{ prefill: Prefill; send: (p: Omit<Prefill, "n">) => void } | null>(null)

export function QuoteProvider({ children }: { children: ReactNode }) {
  const [prefill, setPrefill] = useState<Prefill>({ tipo: "", telefono: "", n: 0 })
  const send = (p: Omit<Prefill, "n">) => {
    setPrefill((old) => ({ ...p, n: old.n + 1 }))
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches
    document.getElementById("contacto")?.scrollIntoView({ behavior: reduce ? "auto" : "smooth" })
    setTimeout(() => document.getElementById("f-nombre")?.focus({ preventScroll: true }), 600)
  }
  return <QuoteCtx.Provider value={{ prefill, send }}>{children}</QuoteCtx.Provider>
}
const useQuote = () => {
  const ctx = useContext(QuoteCtx)
  if (!ctx) throw new Error("QuoteProvider missing")
  return ctx
}

const PHONE_RE = /^[0-9+\s]{9,15}$/

function JobSelect({ id, value, onChange, invalid, describedBy }: {
  id: string; value: string; onChange: (v: string) => void; invalid?: boolean; describedBy?: string
}) {
  return (
    <Select value={value} onValueChange={onChange}>
      <SelectTrigger id={id} className="w-full" aria-invalid={invalid || undefined} aria-describedby={describedBy}>
        <SelectValue placeholder="Elige un trabajo" />
      </SelectTrigger>
      <SelectContent position="popper">
        {JOB_TYPES.map((t) => (
          <SelectItem key={t} value={t}>{t}</SelectItem>
        ))}
      </SelectContent>
    </Select>
  )
}

function FieldError({ id, show, children }: { id: string; show: boolean; children: ReactNode }) {
  return show ? <p id={id} className="field-error">{children}</p> : null
}

/* ------------------------------------------------------------------
   Presupuesto rápido (portada)
   ------------------------------------------------------------------ */
export function QuickQuote({ className, title = "Presupuesto sin compromiso", lead = "Dime qué necesitas y te llamo hoy mismo.", cta = "Continuar" }: {
  className?: string; title?: string; lead?: string; cta?: string
}) {
  const { send } = useQuote()
  const uid = useId()
  const [tipo, setTipo] = useState("")
  const [tel, setTel] = useState("")
  const [tried, setTried] = useState(false)
  const bad = { tipo: !tipo, tel: !PHONE_RE.test(tel.trim()) }

  const submit = (e: FormEvent) => {
    e.preventDefault()
    setTried(true)
    if (bad.tipo || bad.tel) return
    send({ tipo, telefono: tel })
  }

  return (
    <form className={cn("quick", className)} onSubmit={submit} noValidate aria-labelledby={`${uid}-h`}>
      <h2 id={`${uid}-h`} className="quick-title">{title}</h2>
      <p className="quick-lead">{lead}</p>
      <div className="field">
        <Label htmlFor={`${uid}-tipo`}>¿Qué necesitas?</Label>
        <JobSelect id={`${uid}-tipo`} value={tipo} onChange={setTipo} invalid={tried && bad.tipo} describedBy={`${uid}-etipo`} />
        <FieldError id={`${uid}-etipo`} show={tried && bad.tipo}>Elige el tipo de trabajo.</FieldError>
      </div>
      <div className="field">
        <Label htmlFor={`${uid}-tel`}>Tu teléfono</Label>
        <Input id={`${uid}-tel`} type="tel" inputMode="tel" autoComplete="tel" placeholder="6XX XXX XXX"
          value={tel} onChange={(e) => setTel(e.target.value)} aria-invalid={(tried && bad.tel) || undefined} aria-describedby={`${uid}-etel`} />
        <FieldError id={`${uid}-etel`} show={tried && bad.tel}>Escribe un teléfono de 9 cifras.</FieldError>
      </div>
      <Button type="submit" size="lg" className="w-full">
        {cta} <ArrowRight data-icon="inline-end" />
      </Button>
      <p className="quick-alt">o llama al <a href={CONTACT.phoneHref}>{CONTACT.phone}</a></p>
    </form>
  )
}

/* ------------------------------------------------------------------
   Formulario completo de presupuesto
   ------------------------------------------------------------------ */
type Fields = { nombre: string; telefono: string; email: string; tipo: string; poblacion: string; mensaje: string; privacidad: boolean }
const EMPTY: Fields = { nombre: "", telefono: "", email: "", tipo: "", poblacion: "", mensaje: "", privacidad: false }

export function QuoteForm({ className, title = "Formulario de presupuesto", showTitle = true }: {
  className?: string; title?: string; showTitle?: boolean
}) {
  const { prefill } = useQuote()
  const [f, setF] = useState<Fields>(EMPTY)
  const [seen, setSeen] = useState(0)
  const [files, setFiles] = useState(0)
  const [tried, setTried] = useState(false)
  const [status, setStatus] = useState<{ ok: boolean; msg: string } | null>(null)

  // Aplica lo que llegue del presupuesto rápido
  if (prefill.n !== seen) {
    setSeen(prefill.n)
    setF((old) => ({ ...old, tipo: prefill.tipo, telefono: prefill.telefono }))
  }

  const set = <K extends keyof Fields>(k: K, v: Fields[K]) => setF((old) => ({ ...old, [k]: v }))
  const bad = {
    nombre: !f.nombre.trim(),
    telefono: !PHONE_RE.test(f.telefono.trim()),
    email: !!f.email && !/^\S+@\S+\.\S+$/.test(f.email),
    tipo: !f.tipo,
    mensaje: !f.mensaje.trim(),
    privacidad: !f.privacidad,
  }
  const show = (k: keyof typeof bad) => tried && bad[k]
  const inv = (k: keyof typeof bad) => show(k) || undefined

  const submit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setTried(true)
    const first = (Object.keys(bad) as (keyof typeof bad)[]).find((k) => bad[k])
    if (first) {
      setStatus({ ok: false, msg: "Faltan datos: revisa los campos marcados en rojo." })
      document.getElementById(`f-${first}`)?.focus()
      return
    }
    // MAQUETA: todavía no hay servicio de envío (Formspree / Netlify Forms).
    setStatus({ ok: true, msg: "Gracias. (Maqueta: el formulario todavía no envía mensajes de verdad.)" })
    setF(EMPTY)
    setFiles(0)
    setTried(false)
    e.currentTarget.reset()
  }

  return (
    <form id="form" className={cn("quote-form", className)} onSubmit={submit} noValidate aria-label={title}>
      {showTitle && <h3 className="form-title">{title}</h3>}
      <p className="form-sub">Te respondo en menos de 24 horas laborables. Los campos con * son obligatorios.</p>

      <div className="field">
        <Label htmlFor="f-nombre">Nombre *</Label>
        <Input id="f-nombre" autoComplete="name" value={f.nombre} onChange={(e) => set("nombre", e.target.value)} aria-invalid={inv("nombre")} aria-describedby="e-nombre" />
        <FieldError id="e-nombre" show={show("nombre")}>Escribe tu nombre para saber por quién preguntar.</FieldError>
      </div>
      <div className="field-row">
        <div className="field">
          <Label htmlFor="f-telefono">Teléfono *</Label>
          <Input id="f-telefono" type="tel" inputMode="tel" autoComplete="tel" value={f.telefono} onChange={(e) => set("telefono", e.target.value)} aria-invalid={inv("telefono")} aria-describedby="e-telefono" />
          <FieldError id="e-telefono" show={show("telefono")}>Escribe un teléfono de 9 cifras, por ejemplo 600 123 456.</FieldError>
        </div>
        <div className="field">
          <Label htmlFor="f-email">Correo electrónico</Label>
          <Input id="f-email" type="email" autoComplete="email" value={f.email} onChange={(e) => set("email", e.target.value)} aria-invalid={inv("email")} aria-describedby="e-email" />
          <FieldError id="e-email" show={show("email")}>Revisa el correo: falta la @ o el dominio.</FieldError>
        </div>
      </div>
      <div className="field-row">
        <div className="field">
          <Label htmlFor="f-tipo">¿Qué necesitas? *</Label>
          <JobSelect id="f-tipo" value={f.tipo} onChange={(v) => set("tipo", v)} invalid={show("tipo")} describedBy="e-tipo" />
          <FieldError id="e-tipo" show={show("tipo")}>Elige el tipo de trabajo.</FieldError>
        </div>
        <div className="field">
          <Label htmlFor="f-poblacion">Población</Label>
          <Input id="f-poblacion" autoComplete="address-level2" value={f.poblacion} onChange={(e) => set("poblacion", e.target.value)} />
        </div>
      </div>
      <div className="field">
        <Label htmlFor="f-mensaje">Cuéntame un poco *</Label>
        <Textarea id="f-mensaje" rows={4} value={f.mensaje} onChange={(e) => set("mensaje", e.target.value)} aria-invalid={inv("mensaje")} aria-describedby="e-mensaje"
          placeholder="Por ejemplo: quiero cambiar 3 ventanas correderas del salón y una puerta de terraza." />
        <FieldError id="e-mensaje" show={show("mensaje")}>Cuéntame en una frase qué trabajo necesitas.</FieldError>
      </div>
      <div className="field">
        <label className="file-drop" htmlFor="f-fotos">
          <input id="f-fotos" name="fotos" type="file" accept="image/*" multiple onChange={(e) => setFiles(e.target.files?.length ?? 0)} />
          <Camera aria-hidden className="file-drop-icon" />
          <span><strong>Adjunta fotos (opcional).</strong> Con una foto puedo darte un precio orientativo antes de ir.</span>
          {files > 0 && <em className="file-list" aria-live="polite">{files} foto{files > 1 ? "s" : ""} seleccionada{files > 1 ? "s" : ""}</em>}
        </label>
      </div>
      <div className="field">
        <div className="check">
          <Checkbox id="f-privacidad" checked={f.privacidad} onCheckedChange={(v) => set("privacidad", v === true)} aria-invalid={inv("privacidad")} aria-describedby="e-privacidad" />
          <Label htmlFor="f-privacidad" className="check-label">He leído y acepto la <a href="#">política de privacidad</a>. *</Label>
        </div>
        <FieldError id="e-privacidad" show={show("privacidad")}>Necesito tu permiso para guardar tus datos y llamarte.</FieldError>
      </div>

      {/* Campo trampa anti-spam */}
      <input type="text" name="_gotcha" className="hp" tabIndex={-1} autoComplete="off" aria-hidden="true" />

      <Button type="submit" size="lg" className="w-full">Enviar solicitud</Button>
      <p className={cn("form-status", status && (status.ok ? "is-ok" : "is-error"))} role="status" aria-live="polite">{status?.msg}</p>
    </form>
  )
}
