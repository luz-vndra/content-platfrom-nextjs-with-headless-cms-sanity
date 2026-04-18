import { Post } from "@/types/post"
import BlogCard from "./BlogCard"

export default function BlogList({ posts }: { posts: Post[] }) {
  return (
    <div>
      {posts.map((post) => (
        <BlogCard key={post._id} post={post} />
      ))}
    </div>
  )
}