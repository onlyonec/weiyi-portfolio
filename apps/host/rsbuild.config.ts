import { BASE_SHARED, buildRemoteEntries, MANTINE_SHARED, mergeShared, ROUTER_SHARED } from "@minosense/build-config"
import { pluginModuleFederation } from "@module-federation/rsbuild-plugin"
import { defineConfig } from "@rsbuild/core"
import { pluginReact } from "@rsbuild/plugin-react"

const isLocal = !process.env.CI && process.env.NODE_ENV !== "production"

export default defineConfig({
  plugins: [
    pluginReact(),
    pluginModuleFederation({
      name: "hostApp",
      shared: mergeShared(BASE_SHARED, MANTINE_SHARED, ROUTER_SHARED),
      // Host provides the shared MF runtime to all remotes
      experiments: { provideExternalRuntime: true },
    }),
  ],
  source: {
    define: {
      // Injected at build time; consumed by remoteRegistry.ts
      __REMOTE_ENTRIES__: JSON.stringify(buildRemoteEntries(isLocal)),
    },
  },
  server: { port: 3000 },
  output: { assetPrefix: "/" },
  html: { mountId: "root" },
})
