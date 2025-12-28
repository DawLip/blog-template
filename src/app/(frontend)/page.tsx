import HomePage from '@/pages/HomePage'
import React from 'react'
export const dynamic = 'force-dynamic'

async function getPosts() {
  // try {
  const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/posts?limit=10`, {
    cache: 'no-store',
  })

  if (!res.ok) throw new Error('Nie udało się pobrać wpisów')

  const data = await res.json()

  return data.docs
  // } catch {
  //   return []
  // }
}

export default async function Page() {
  const posts = await getPosts()

  return (
    <HomePage posts={posts} />
  )
}
