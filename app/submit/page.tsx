'use client'
import { useState } from 'react'
import { supabase } from '@/lib/supabase'

export default function SubmitPage() {
  const [title, setTitle] = useState('')
  const [content, setContent] = useState('')
  const [tags, setTags] = useState('')
  const [author, setAuthor] = useState('')
  const [submitted, setSubmitted] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  async function handleSubmit() {
    if (!title || !content || !author) {
      setError('Please fill in all required fields!')
      return
    }
    setLoading(true)
    setError('')

    const slug = title
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/(^-|-$)/g, '')
      + '-' + Date.now()

    const tagArray = tags
      .split(',')
      .map(t => t.trim())
      .filter(Boolean)

    const { error: err } = await supabase
      .from('posts')
      .insert({
        title,
        slug,
        markdown: `*Submitted by: ${author}*\n\n${content}`,
        tags: tagArray,
        published: false
      })

    setLoading(false)
    if (err) {
      setError('Something went wrong. Please try again!')
    } else {
      setSubmitted(true)
    }
  }

  if (submitted) {
    return (
      <main style={{ minHeight: '100vh', background: '#0f0f0f', color: '#fff', fontFamily: 'system-ui, sans-serif', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <div style={{ textAlign: 'center', padding: '2rem' }}>
          <div style={{ fontSize: '48px', marginBottom: '1rem' }}>🎉</div>
          <h2 style={{ fontSize: '24px', fontWeight: 600, marginBottom: '1rem' }}>Post Submitted!</h2>
          <p style={{ color: '#666', marginBottom: '2rem' }}>Thank you! Your post is under review and will be published soon.</p>
          <a href="/" style={{ background: '#7c6af7', color: '#fff', padding: '10px 24px', borderRadius: '8px', textDecoration: 'none', fontSize: '14px' }}>
            Back to Blog
          </a>
        </div>
      </main>
    )
  }

  return (
    <main style={{ minHeight: '100vh', background: '#0f0f0f', color: '#fff', fontFamily: 'system-ui, sans-serif' }}>
      
      {/* Header */}
      <header style={{ borderBottom: '1px solid #222', padding: '1.5rem 2rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div>
          <h1 style={{ fontSize: '22px', fontWeight: 600, margin: 0 }}>✦ MyBlog</h1>
          <p style={{ fontSize: '12px', color: '#666', margin: '2px 0 0' }}>thoughts & ideas</p>
        </div>
        <a href="/" style={{ color: '#aaa', textDecoration: 'none', fontSize: '14px' }}>← Back to blog</a>
      </header>

      <section style={{ maxWidth: '680px', margin: '0 auto', padding: '3rem 2rem' }}>
        
        {/* Title */}
        <div style={{ marginBottom: '2.5rem' }}>
          <span style={{ fontSize: '12px', background: '#1a1a2e', color: '#7c6af7', padding: '4px 14px', borderRadius: '20px', border: '1px solid #2d2b5e' }}>
            Write for us
          </span>
          <h2 style={{ fontSize: '32px', fontWeight: 700, margin: '1rem 0 0.5rem' }}>Share your knowledge</h2>
          <p style={{ color: '#555', fontSize: '15px', lineHeight: 1.7 }}>
            Have something useful to share? Submit your blog post and help others learn.
          </p>
        </div>

        {/* Form */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
          
          {/* Author */}
          <div>
            <label style={{ display: 'block', fontSize: '13px', color: '#888', marginBottom: '6px' }}>
              Your name *
            </label>
            <input
              type="text"
              placeholder="e.g. John Doe"
              value={author}
              onChange={e => setAuthor(e.target.value)}
              style={{ width: '100%', background: '#111', border: '1px solid #222', borderRadius: '8px', padding: '12px 14px', color: '#fff', fontSize: '15px', outline: 'none', boxSizing: 'border-box' }}
            />
          </div>

          {/* Title */}
          <div>
            <label style={{ display: 'block', fontSize: '13px', color: '#888', marginBottom: '6px' }}>
              Post title *
            </label>
            <input
              type="text"
              placeholder="e.g. 5 Things I Learned as a Developer"
              value={title}
              onChange={e => setTitle(e.target.value)}
              style={{ width: '100%', background: '#111', border: '1px solid #222', borderRadius: '8px', padding: '12px 14px', color: '#fff', fontSize: '15px', outline: 'none', boxSizing: 'border-box' }}
            />
          </div>

          {/* Tags */}
          <div>
            <label style={{ display: 'block', fontSize: '13px', color: '#888', marginBottom: '6px' }}>
              Tags (comma separated)
            </label>
            <input
              type="text"
              placeholder="e.g. coding, tips, beginners"
              value={tags}
              onChange={e => setTags(e.target.value)}
              style={{ width: '100%', background: '#111', border: '1px solid #222', borderRadius: '8px', padding: '12px 14px', color: '#fff', fontSize: '15px', outline: 'none', boxSizing: 'border-box' }}
            />
          </div>

          {/* Content */}
          <div>
            <label style={{ display: 'block', fontSize: '13px', color: '#888', marginBottom: '6px' }}>
              Your post content * (supports Markdown)
            </label>
            <textarea
              placeholder="## My Post Title&#10;&#10;Write your content here...&#10;&#10;You can use **bold**, *italic*, and ## headings"
              value={content}
              onChange={e => setContent(e.target.value)}
              rows={14}
              style={{ width: '100%', background: '#111', border: '1px solid #222', borderRadius: '8px', padding: '12px 14px', color: '#fff', fontSize: '14px', outline: 'none', resize: 'vertical', lineHeight: 1.7, fontFamily: 'monospace', boxSizing: 'border-box' }}
            />
            <p style={{ fontSize: '12px', color: '#444', marginTop: '6px' }}>
              Supports Markdown: **bold**, *italic*, ## Heading, `code`
            </p>
          </div>

          {/* Error */}
          {error && (
            <div style={{ background: '#1a0a0a', border: '1px solid #3a1a1a', borderRadius: '8px', padding: '12px 14px', color: '#e57373', fontSize: '14px' }}>
              {error}
            </div>
          )}

          {/* Submit */}
          <button
            onClick={handleSubmit}
            disabled={loading}
            style={{ background: loading ? '#333' : '#7c6af7', color: '#fff', border: 'none', borderRadius: '8px', padding: '14px', fontSize: '15px', fontWeight: 500, cursor: loading ? 'not-allowed' : 'pointer', transition: 'background 0.15s' }}
          >
            {loading ? 'Submitting...' : 'Submit Post →'}
          </button>

          <p style={{ fontSize: '12px', color: '#333', textAlign: 'center' }}>
            Posts are reviewed before publishing. Usually within 24 hours.
          </p>
        </div>
      </section>
    </main>
  )
}