import { StrictMode } from "react"
import { createRoot } from "react-dom/client"
import "@/index.css"
import "@/styles/v3.css"
import V3 from "@/pages/V3"

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <V3 />
  </StrictMode>
)
