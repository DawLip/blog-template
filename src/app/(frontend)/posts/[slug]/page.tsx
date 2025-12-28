import React from 'react'
import { RichText } from '@payloadcms/richtext-lexical/react'
import { notFound } from 'next/navigation'
import ArticlePage from '@/pages/ArticlePage'

export const revalidate = 60

export async function generateStaticParams() {
  try {
    const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/posts?limit=100`)
    if (!res.ok) return []

    const data = await res.json()
    return data.docs.map((post: { slug: string }) => ({
      slug: post.slug,
    }))
  } catch {
    return []
  }
}

export default async function PostPage({ params }: { params: any }) {
  const { slug } = params

  const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/posts/?title=${slug}`, {
    next: { revalidate: 60 },
  })

  if (!res.ok) return notFound()

  const data = await res.json()
  const post = data?.docs?.[0]
  if (!post) return notFound()

  return <ArticlePage post={post} />
}

