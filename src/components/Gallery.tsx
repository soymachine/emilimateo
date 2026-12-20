import { useEffect, useMemo, useState, type CSSProperties } from "react"
import { ChevronLeft, ChevronRight } from "lucide-react"
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group"
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { WORKS, type ServiceId } from "@/data"
import { cn } from "@/lib/utils"

export type Filter = ServiceId | "todos"

export const FILTERS: { id: Filter; label: string }[] = [
  { id: "todos", label: "Todos" },
  { id: "ventanas", label: "Ventanas" },
  { id: "puertas", label: "Puertas" },
  { id: "toldos", label: "Toldos" },
  { id: "mamparas", label: "Mamparas" },
  { id: "verjas", label: "Verjas" },
]

/** Filtros (ToggleGroup de shadcn) */
export function GalleryFilters({ value, onChange, className }: { value: Filter; onChange: (f: Filter) => void; className?: string }) {
  return (
    <ToggleGroup type="single" value={value} onValueChange={(v) => v && onChange(v as Filter)}
      className={cn("filters", className)} aria-label="Filtrar trabajos" spacing={2}>
      {FILTERS.map((f) => (
        <ToggleGroupItem key={f.id} value={f.id} variant="outline">{f.label}</ToggleGroupItem>
      ))}
    </ToggleGroup>
  )
}

/** Galería filtrable con visor (Dialog de shadcn). El aspecto lo pone cada versión por CSS. */
export function Gallery({ filter, className, showCaptions = true }: { filter: Filter; className?: string; showCaptions?: boolean }) {
  const items = useMemo(() => WORKS.filter((w) => filter === "todos" || w.cat === filter), [filter])
  const [open, setOpen] = useState<number | null>(null)
  const current = open === null ? null : items[open]
  const step = (d: number) => setOpen((i) => (i === null ? i : (i + d + items.length) % items.length))

  useEffect(() => {
    if (open === null) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") step(1)
      if (e.key === "ArrowLeft") step(-1)
    }
    window.addEventListener("keydown", onKey)
    return () => window.removeEventListener("keydown", onKey)
  })

  return (
    <>
      <ul className={cn("gallery", className)} key={filter}>
        {items.map((w, i) => (
          <li key={w.img + w.caption} className={cn(w.shape && `g-${w.shape}`)} style={{ "--i": i } as CSSProperties}>
            <button type="button" onClick={() => setOpen(i)} aria-label={`Ampliar: ${w.caption}`}>
              <img src={w.img} alt={w.alt} loading="lazy" />
              {showCaptions && <span className="g-cap">{w.caption}</span>}
            </button>
          </li>
        ))}
      </ul>

      <Dialog open={open !== null} onOpenChange={(o) => !o && setOpen(null)}>
        <DialogContent className="lightbox" aria-describedby={undefined}>
          {current && (
            <figure>
              <img src={current.img} alt={current.alt} />
              <figcaption>
                <DialogTitle className="lb-title">{current.caption}</DialogTitle>
                <DialogDescription className="lb-count">{(open ?? 0) + 1} de {items.length}</DialogDescription>
              </figcaption>
            </figure>
          )}
          {items.length > 1 && (
            <>
              <Button type="button" variant="ghost" size="icon-lg" className="lb-nav lb-prev" onClick={() => step(-1)} aria-label="Foto anterior"><ChevronLeft /></Button>
              <Button type="button" variant="ghost" size="icon-lg" className="lb-nav lb-next" onClick={() => step(1)} aria-label="Foto siguiente"><ChevronRight /></Button>
            </>
          )}
        </DialogContent>
      </Dialog>
    </>
  )
}
