import { cn } from "@/lib/utils"

const VERSIONS = [
  { href: "/v1", n: 1, label: "Taller" },
  { href: "/v2", n: 2, label: "Espectacular" },
  { href: "/v3", n: 3, label: "Sencilla" },
]

/** Aviso de maqueta con selector de versión. Quitar al publicar. */
export function MockBanner({ current, className }: { current: 1 | 2 | 3; className?: string }) {
  return (
    <div className={cn("mock-banner", className)} role="note">
      <span className="mock-text">Maqueta: fotos, teléfono y textos de ejemplo.</span>
      <nav className="mock-versions" aria-label="Versiones de la maqueta">
        <span>Ver versión</span>
        {VERSIONS.map((v) => (
          <a key={v.n} href={v.href} aria-current={v.n === current ? "page" : undefined} title={v.label}>
            {v.n}<span className="sr-only">: {v.label}</span>
          </a>
        ))}
      </nav>
    </div>
  )
}
