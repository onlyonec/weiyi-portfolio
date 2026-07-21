# Minosense Portfolio

The source code for my portfolio and principal engineering showcase, deployed at [minosense.com](https://minosense.com).

## Architecture

I built this site as a static microfrontend to demonstrate scale patterns. 

- **Host App (`host`)**: Owns the Mantine theme runtime, React Router, and the lazy remote registry.
- **Remotes**: `profile`, `caseStudies`, and `blog` act as independent features.
- **Shared Packages**: Local packages for `ui` components and `build-config`.

Everything compiles into a single static artifact deployed to Cloudflare Pages. 

### Stack

- **React 19**
- **React Router 7** (client-side/declarative mode)
- **Mantine v9** (default dark mode)
- **Rsbuild v2**
- **Module Federation v2**
- **Biome** 
- **Yarn Workspaces**

## Directory Structure

```text
.
├── apps/
│   ├── host/          # Host (routing, theme toggle, nav)
│   ├── blog/          # Remote: MDX blog
│   ├── caseStudies/   # Remote: Case studies
│   └── profile/       # Remote: Landing page & profile
├── packages/
│   ├── build-config/  # Rsbuild & Federation presets
│   └── ui/            # Shared components
├── package.json
└── biome.json
```

## Development

```bash
yarn install

# Start the dev server for the host and all remotes
yarn dev

# Build for production
yarn build
```

The app serves at `http://localhost:3000`.

## Design

The site uses default Mantine with a dark-mode-first aesthetic. Case studies include system architecture SVG diagrams and scale metrics. 

I keep this repository public as an architectural showcase for technical founders and engineering leadership.