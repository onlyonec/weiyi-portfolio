import { Stack, Text, Title } from "@mantine/core"
import { useParams } from "react-router"

export default function BlogPostPage() {
  const { slug } = useParams<{ slug: string }>()
  return (
    <Stack gap="lg" maw={760} mx="auto" py="xl">
      <Title order={2}>{slug}</Title>
      <Text c="dimmed">Full article coming soon.</Text>
    </Stack>
  )
}
