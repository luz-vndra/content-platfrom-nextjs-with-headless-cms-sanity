import { client } from "./sanity";
import { getAllPostsQuery, getPostBySlugQuery } from "./queries";

export async function getAllPosts() {
  return client.fetch(getAllPostsQuery);
}

export async function getPostBySlug(slug: string) {
  return client.fetch(getPostBySlugQuery, { slug });
}