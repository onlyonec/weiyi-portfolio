import { BASE_SHARED, MANTINE_SHARED, mergeShared, REMOTES } from "@minosense/build-config"
import { pluginModuleFederation } from "@module-federation/rsbuild-plugin"
import { defineConfig } from "@rsbuild/core"
import { pluginReact } from "@rsbuild/plugin-react"

const remote = REMOTES.profile
const isDev = process.env.NODE_ENV !== "production"
const assetPrefix = isDev ? `http://localhost:${remote.port}/` : `${remote.assetPrefix}/`

export default defineConfig({
  plugins: [
    pluginReact(),
    pluginModuleFederation({
      name: remote.name,
      exposes: {
        "./ProfilePage": "./src/ProfilePage.tsx",
        "./AboutPage": "./src/AboutPage.tsx",
      },
      shared: mergeShared(BASE_SHARED, MANTINE_SHARED),
      dts: false,
    }),
  ],
  server: { port: remote.port },
  output: { assetPrefix },
  html: { mountId: "root" },
})
