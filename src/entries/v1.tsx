import { StrictMode } from "react"
import { createRoot } from "react-dom/client"
import "@/index.css"
import "@/styles/v1.css"
import V1 from "@/pages/V1"

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <V1 />
  </StrictMode>
)
