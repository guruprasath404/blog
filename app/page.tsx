import { getAllPosts } from '@/lib/posts'
import Link from 'next/link'

export default async function Home() {
  const posts = await getAllPosts()
  return (
    <main style={{ padding: '2rem' }}>
      <h1>My Blog</h1>
      {posts.map((post: any) => (
        <div key={post.id} style={{ margin: '1.5rem 0' }}>
          <Link href={`/${post.slug}`}>
            <h2>{post.title}</h2>
          </Link>
          <p>{new Date(post.created_at).toLocaleDateString()}</p>
        </div>
      ))}
    </main>
  )
}