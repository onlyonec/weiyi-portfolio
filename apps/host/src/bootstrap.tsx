import { MantineProvider } from "@mantine/core"
import "@mantine/core/styles.css"
import { createRoot } from "react-dom/client"
import { App } from "./App"

const root = document.getElementById("root")
if (!root) throw new Error("No #root element — check html.mountId in rsbuild.config.ts")

createRoot(root).render(
  <MantineProvider defaultColorScheme="dark">
    <App />
  </MantineProvider>,
)
