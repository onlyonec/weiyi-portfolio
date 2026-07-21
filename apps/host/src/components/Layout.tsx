import { AppShell, Burger, Button, Group, NavLink, useMantineColorScheme } from "@mantine/core"
import { useDisclosure } from "@mantine/hooks"
import type { ReactNode } from "react"
import { Link, useLocation } from "react-router"

const NAV_LINKS = [
  { to: "/", label: "Profile" },
  { to: "/projects", label: "Projects" },
  { to: "/blog", label: "Blog" },
  { to: "/how-its-built", label: "How It's Built" },
]

type LayoutProps = { children: ReactNode }

export function Layout({ children }: LayoutProps) {
  const [opened, { toggle }] = useDisclosure()
  const { colorScheme, toggleColorScheme } = useMantineColorScheme()
  const { pathname } = useLocation()

  return (
    <AppShell
      header={{ height: 60 }}
      navbar={{ width: 220, breakpoint: "sm", collapsed: { mobile: !opened } }}
      padding="md"
    >
      <AppShell.Header>
        <Group h="100%" px="md" justify="space-between">
          <Group>
            <Burger opened={opened} onClick={toggle} hiddenFrom="sm" size="sm" />
            <strong>Minosense</strong>
          </Group>
          <Button variant="subtle" size="sm" onClick={() => toggleColorScheme()}>
            {colorScheme === "dark" ? "Light" : "Dark"}
          </Button>
        </Group>
      </AppShell.Header>

      <AppShell.Navbar p="md">
        {NAV_LINKS.map((link) => (
          <NavLink key={link.to} component={Link} to={link.to} label={link.label} active={pathname === link.to} />
        ))}
      </AppShell.Navbar>

      <AppShell.Main>{children}</AppShell.Main>
    </AppShell>
  )
}
