import { getCollection } from 'astro:content'

/** All published posts, newest first. */
export async function getPosts() {
  const posts = await getCollection('posts', ({ data }) => data.published)
  return posts.sort((a, b) => b.data.date.getTime() - a.data.date.getTime())
}

export const isoDate = (date: Date) => date.toISOString().slice(0, 10)
