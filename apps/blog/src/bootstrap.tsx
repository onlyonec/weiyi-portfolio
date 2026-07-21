import { MantineProvider } from "@mantine/core"
import { createRoot } from "react-dom/client"
import "@mantine/core/styles.css"
import BlogListPage from "./BlogListPage"

const root = document.getElementById("root")
if (root) {
  createRoot(root).render(
    <MantineProvider defaultColorScheme="dark">
      <BlogListPage />
    </MantineProvider>,
  )
}
