import { getAllPosts } from '@/lib/posts'
import Link from 'next/link'

export default async function Home() {
  const posts = await getAllPosts()
  return (
    <main style={{ minHeight: '100vh', background: '#0f0f0f', color: '#fff', fontFamily: 'system-ui, sans-serif' }}>
      
      {/* Header */}
      <header style={{ borderBottom: '1px solid #222', padding: '1.5rem 2rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div>
          <h1 style={{ fontSize: '22px', fontWeight: 600, margin: 0, color: '#fff' }}>✦ MyBlog</h1>
          <p style={{ fontSize: '12px', color: '#666', margin: '2px 0 0' }}>thoughts & ideas</p>
        </div>
        <nav style={{ display: 'flex', gap: '1.5rem' }}>
          <a href="/" style={{ color: '#aaa', textDecoration: 'none', fontSize: '14px' }}>Home</a>
          <a href="/about" style={{ color: '#aaa', textDecoration: 'none', fontSize: '14px' }}>About</a>
          <a href="/submit" style={{ color: '#7c6af7', textDecoration: 'none', fontSize: '14px', border: '1px solid #2d2b5e', padding: '6px 14px', borderRadius: '20px' }}>Write for us</a>
        </nav>
      </header>

      {/* Hero */}
      <section style={{ padding: '5rem 2rem 3rem', maxWidth: '800px', margin: '0 auto', textAlign: 'center' }}>
        <span style={{ fontSize: '12px', background: '#1a1a2e', color: '#7c6af7', padding: '4px 14px', borderRadius: '20px', border: '1px solid #2d2b5e' }}>Welcome to my blog</span>
        <h2 style={{ fontSize: '48px', fontWeight: 700, margin: '1.5rem 0 1rem', lineHeight: 1.2, background: 'linear-gradient(135deg, #fff 0%, #888 100%)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
          Ideas worth reading
        </h2>
        <p style={{ fontSize: '18px', color: '#666', maxWidth: '500px', margin: '0 auto', lineHeight: 1.7 }}>
          A collection of thoughts on technology, design, and everything in between.
        </p>
      </section>

      {/* Posts */}
      <section style={{ maxWidth: '800px', margin: '0 auto', padding: '2rem' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
          <h3 style={{ fontSize: '14px', color: '#555', textTransform: 'uppercase', letterSpacing: '0.1em', margin: 0 }}>Latest posts</h3>
          <span style={{ fontSize: '13px', color: '#444' }}>{posts.length} articles</span>
        </div>

        {posts.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '4rem', border: '1px dashed #222', borderRadius: '12px' }}>
            <p style={{ color: '#444', fontSize: '16px' }}>No posts yet. Check back soon!</p>
          </div>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1px', background: '#1a1a1a', borderRadius: '12px', overflow: 'hidden', border: '1px solid #222' }}>
            {posts.map((post: any, i: number) => (
              <Link key={post.id} href={`/${post.slug}`} style={{ textDecoration: 'none' }}>
                <div style={{ background: '#0f0f0f', padding: '1.5rem 2rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center', transition: 'background 0.15s' }}
                  onMouseEnter={e => (e.currentTarget.style.background = '#151515')}
                  onMouseLeave={e => (e.currentTarget.style.background = '#0f0f0f')}>
                  <div style={{ flex: 1 }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '6px' }}>
                      <span style={{ fontSize: '11px', color: '#444' }}>#{String(i + 1).padStart(2, '0')}</span>
                      {post.tags?.slice(0, 2).map((tag: string) => (
                        <span key={tag} style={{ fontSize: '11px', background: '#1a1a1a', color: '#666', padding: '2px 8px', borderRadius: '4px', border: '1px solid #222' }}>{tag}</span>
                      ))}
                    </div>
                    <h2 style={{ fontSize: '17px', fontWeight: 500, color: '#e0e0e0', margin: '0 0 4px' }}>{post.title}</h2>
                    <p style={{ fontSize: '13px', color: '#444', margin: 0 }}>
                      {new Date(post.created_at).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}
                    </p>
                  </div>
                  <span style={{ color: '#333', fontSize: '18px', marginLeft: '1rem' }}>→</span>
                </div>
              </Link>
            ))}
          </div>
        )}
      </section>

      {/* Footer */}
      <footer style={{ borderTop: '1px solid #1a1a1a', padding: '2rem', textAlign: 'center', marginTop: '4rem' }}>
        <p style={{ fontSize: '13px', color: '#333' }}>Built with Next.js & Supabase</p>
      </footer>
    </main>
  )
}