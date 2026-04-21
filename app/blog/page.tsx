import { getAllPosts } from "@/lib/api"
import BlogList from "@/components/blog/BlogList"
import { urlFor } from "@/lib/sanity.image";
import Image from "next/image";

export const revalidate = 60 // ISR fallback

export default async function BlogPage() {
  const posts = await getAllPosts()

  return (
    <main>
      <h1>Blog</h1>
      <BlogList posts={posts} />
    </main>
  )
}