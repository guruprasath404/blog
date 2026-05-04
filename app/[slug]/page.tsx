import { getPostBySlug } from '@/lib/posts'
import ReactMarkdown from 'react-markdown'
import { notFound } from 'next/navigation'

export async function generateMetadata(
  { params }: { params: { slug: string } }
) {
  const post = await getPostBySlug(params.slug)
  return { title: post?.title ?? 'Post not found' }
}

export default async function PostPage(
  { params }: { params: { slug: string } }
) {
  const post = await getPostBySlug(params.slug)
  if (!post) return notFound()
  return (
    <main style={{ padding: '2rem', maxWidth: '720px' }}>
      <h1>{post.title}</h1>
      <ReactMarkdown>{post.markdown}</ReactMarkdown>
    </main>
  )
}