export type RemoteAlias = "profile" | "caseStudies" | "blog"

export interface RemoteConfig {
  /** Module Federation remote name, e.g. "profileApp" */
  name: string
  /** Dev server port */
  port: number
  /** Production asset prefix served by the Router Worker, e.g. "/remotes/profile" */
  assetPrefix: string
  /** Cloudflare Worker name for deployment and service bindings */
  workerName: string
}

export const REMOTES: Record<RemoteAlias, RemoteConfig> = {
  profile: { name: "profileApp", port: 3001, assetPrefix: "/remotes/profile", workerName: "minosense-profile" },
  caseStudies: {
    name: "caseStudiesApp",
    port: 3002,
    assetPrefix: "/remotes/case-studies",
    workerName: "minosense-case-studies",
  },
  blog: { name: "blogApp", port: 3003, assetPrefix: "/remotes/blog", workerName: "minosense-blog" },
}
