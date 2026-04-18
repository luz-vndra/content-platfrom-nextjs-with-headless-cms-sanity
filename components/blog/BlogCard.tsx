import Link from "next/link"
import { Post } from "@/types/post"

export default function BlogCard({ post }: { post: Post }) {
  return (
    <div>
      <h2>{post.title}</h2>
      <Link href={`/blog/${post.slug.current}`}>
        Read More →
      </Link>
    </div>
  )
}