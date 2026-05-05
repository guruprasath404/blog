import { getPostBySlug } from '@/lib/posts'
import { notFound } from 'next/navigation'

export async function generateMetadata(
  { params }: { params: Promise<{ slug: string }> }
) {
  const { slug } = await params
  const post = await getPostBySlug(slug)
  return { title: post?.title ?? 'Post not found' }
}

export default async function PostPage(
  { params }: { params: Promise<{ slug: string }> }
) {
  const { slug } = await params
  const post = await getPostBySlug(slug)
  if (!post) return notFound()
  return (
    <main style={{ padding: '2rem', maxWidth: '720px' }}>
      <h1>{post.title}</h1>
      <p>{post.markdown}</p>
    </main>
  )
}