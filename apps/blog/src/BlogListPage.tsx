import { Card, Stack, Text, Title } from "@mantine/core"

const POSTS = [{ slug: "how-this-site-is-built", title: "How This Site Is Built", date: "2026-06-14" }]

export default function BlogListPage() {
  return (
    <Stack gap="lg" py="xl">
      <Title order={2}>Blog</Title>
      {POSTS.map((post) => (
        <Card key={post.slug} withBorder padding="lg" radius="md">
          <Title order={4}>{post.title}</Title>
          <Text size="sm" c="dimmed">
            {post.date}
          </Text>
        </Card>
      ))}
    </Stack>
  )
}
