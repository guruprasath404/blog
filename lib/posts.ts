import { supabase } from './supabase'

export async function getAllPosts() {
  const { data } = await supabase
    .from('posts')
    .select('*')
    .eq('published', true)
    .order('created_at', { ascending: false })
  return data || []
}

export async function getPostBySlug(slug: string) {
  const { data } = await supabase
    .from('posts')
    .select('*')
    .eq('slug', slug)
    .single()
  return data
}

export async function createPost(
  title: string,
  markdown: string,
  tags: string[]
) {
  const slug = title
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '')
  return supabase
    .from('posts')
    .insert({ title, slug, markdown, tags })
}