import { Badge, Group, Stack, Text, Title } from "@mantine/core"

export default function ProfilePage() {
  return (
    <Stack gap="lg" maw={760} mx="auto" py="xl">
      <div>
        <Title order={1}>Weiyi Lin</Title>
        <Text c="dimmed" size="lg">
          Principal Software Engineer
        </Text>
      </div>
      <Text>
        I build distributed systems, data platforms, and microfrontend architectures. Based in Tokyo. Looking to
        co-found or join an early-stage startup in TechBio or FinTech.
      </Text>
      <Group gap="xs">
        {["Go", "gRPC", "AWS", "React", "Terraform", "Module Federation"].map((tag) => (
          <Badge key={tag} variant="light">
            {tag}
          </Badge>
        ))}
      </Group>
    </Stack>
  )
}
