import { Badge, Card, Group, SimpleGrid, Stack, Text, Title } from "@mantine/core"

interface CaseStudyCard {
  slug: string
  title: string
  subtitle: string
  tags: string[]
}

const CASE_STUDIES: CaseStudyCard[] = [
  {
    slug: "neocortex",
    title: "Long Term Memory / Neocortex",
    subtitle: "Agent memory system with semantic recall and multi-session persistence",
    tags: ["Go", "SQLite", "LLM"],
  },
  {
    slug: "energy-trading",
    title: "Energy Trading Platform",
    subtitle: "16 Go microservices handling real-time trade execution across 11 AWS accounts",
    tags: ["Go", "gRPC", "AWS", "Protobuf"],
  },
  {
    slug: "data-platform",
    title: "Data Platform",
    subtitle: "Dagster + dbt + Redshift pipeline for energy market analytics",
    tags: ["Dagster", "dbt", "Redshift", "Python"],
  },
  {
    slug: "goalgrid",
    title: "GoalGrid",
    subtitle: "Real-time goal tracking app with SSE, Cognito auth, and partnership model",
    tags: ["React", "Go", "Cognito", "SSE"],
  },
  {
    slug: "infrastructure",
    title: "Infrastructure",
    subtitle: "Terraform across 40+ projects, 11 AWS accounts, EKS clusters",
    tags: ["Terraform", "AWS", "EKS", "IaC"],
  },
  {
    slug: "this-site",
    title: "This Portfolio",
    subtitle: "Module Federation microfrontend — host + 3 remotes as a static Cloudflare Pages artifact",
    tags: ["React", "Rsbuild", "Module Federation", "Cloudflare Pages"],
  },
]

export default function CaseStudiesPage() {
  return (
    <Stack gap="lg" py="xl">
      <Title order={2}>Projects</Title>
      <SimpleGrid cols={{ base: 1, sm: 2, lg: 3 }} spacing="md">
        {CASE_STUDIES.map((cs) => (
          <Card key={cs.slug} withBorder padding="lg" radius="md">
            <Stack gap="sm">
              <Title order={4}>{cs.title}</Title>
              <Text size="sm" c="dimmed" lineClamp={2}>
                {cs.subtitle}
              </Text>
              <Group gap="xs" mt="auto">
                {cs.tags.map((tag) => (
                  <Badge key={tag} size="xs" variant="light">
                    {tag}
                  </Badge>
                ))}
              </Group>
            </Stack>
          </Card>
        ))}
      </SimpleGrid>
    </Stack>
  )
}
