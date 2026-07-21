import { MantineProvider } from "@mantine/core"
import { createRoot } from "react-dom/client"
import "@mantine/core/styles.css"
import ProfilePage from "./ProfilePage"

// Standalone bootstrap — only used when running the remote in isolation during dev
const root = document.getElementById("root")
if (root) {
  createRoot(root).render(
    <MantineProvider defaultColorScheme="dark">
      <ProfilePage />
    </MantineProvider>,
  )
}
