import { getAllPosts, getPostBySlug } from "@/lib/api"
import { notFound } from "next/navigation"
import BlogContent from "@/components/blog/BlogContent"
import PortableTextRenderer from "@/components/PortableTextRenderer";
import Image from "next/image";
import { urlFor } from "@/lib/sanity.image";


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
  const { slug } = await params; // ✅

  const post = await getPostBySlug(slug); // ✅ then use

  if (!post) return notFound();

  console.log({ post });

  return (
    <article className="max-w-3xl mx-auto p-6">
      <h1 className="text-3xl font-bold mb-6">{post.title}</h1>
      {post.mainImage && (
        <Image
          src={urlFor(post.mainImage).width(800).height(500).url()}
          alt={post.title}
          width={800}
          height={500}
          className="rounded-lg mb-6"
        />
      )}
      <PortableTextRenderer content={post.content} />
    </article>
  );
}