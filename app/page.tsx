import { getAllPosts } from "@/lib/api";

export default async function Home() {
  const posts = await getAllPosts();

  return (
    <main className="p-6">
      <h1 className="text-3xl font-bold mb-6">Sanity Posts</h1>

      {posts.map((post: any) => (
        <div key={post._id} className="mb-4">
          <h2 className="text-xl font-semibold">{post.title}</h2>
          <p className="text-gray-400">{post.slug.current}</p>
        </div>
      ))}
    </main>
  );
}
