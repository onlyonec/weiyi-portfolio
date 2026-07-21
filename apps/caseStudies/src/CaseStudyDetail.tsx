import { Stack, Text, Title } from "@mantine/core"
import { useParams } from "react-router"

export default function CaseStudyDetail() {
  const { slug } = useParams<{ slug: string }>()
  return (
    <Stack gap="lg" maw={760} mx="auto" py="xl">
      <Title order={2}>{slug ?? "Case Study"}</Title>
      <Text c="dimmed">Full write-up coming soon.</Text>
    </Stack>
  )
}
