import type { ReactNode } from "react"

interface SceneProps {
  id: string
  children: ReactNode
  fullViewport?: boolean
  sticky?: boolean
  className?: string
}

export function Scene({ id, children, fullViewport, sticky, className = "" }: SceneProps) {
  return (
    <section
      id={id}
      className={["scene", fullViewport ? "scene--full" : "", sticky ? "scene--sticky" : "", className]
        .filter(Boolean)
        .join(" ")}
    >
      {children}
    </section>
  )
}
