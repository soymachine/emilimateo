import { StrictMode } from "react"
import { createRoot } from "react-dom/client"
import "@/index.css"
import "@/styles/v2.css"
import V2 from "@/pages/V2"

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <V2 />
  </StrictMode>
)
