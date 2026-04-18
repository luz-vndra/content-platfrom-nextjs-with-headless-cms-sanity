import { getAllPosts, getPostBySlug } from "@/lib/api"
import { notFound } from "next/navigation"
import BlogContent from "@/components/blog/BlogContent"

export const revalidate = 60 // ISR

// 🔥 THIS IS THE CORE SSG STEP
export async function generateStaticParams() {
  const posts = await getAllPosts()

  return posts.map((post: any) => ({
    slug: post.slug.current,
  }))
}

export default async function BlogPostPage({
  params,
}: {
  params: { slug: string }
}) {
  const { slug } = await params // ✅

  const post = await getPostBySlug(slug) // ✅ then use

  if (!post) return notFound()

  return (
    <main>
      <h1>{post.title}</h1>
      <BlogContent content={post.content} />
    </main>
  )
}