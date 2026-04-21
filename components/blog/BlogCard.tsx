import Link from "next/link"
import Image from "next/image";
import { Post } from "@/types/post"
import { urlFor } from "@/lib/sanity.image";

export default function BlogCard({ post }: { post: Post }) {
  return (
    <div className="border p-4 rounded-lg hover:shadow">
      {/* ✅ IMAGE */}
      {post.mainImage && (
        <Image
          src={urlFor(post.mainImage).width(600).height(350).url()}
          alt={post.title}
          width={600}
          height={350}
          className="rounded-md mb-3"
        />
      )}

      <h2 className="text-xl font-semibold">{post.title}</h2>

      <Link href={`/blog/${post.slug.current}`}>Read More →</Link>
    </div>
  );
}