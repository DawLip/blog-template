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

export default async function HomePage() {
  const posts = await getPosts()

  return (
    <div className="twp flex flex-col w-full items-center gap-8">
      <Section title="Ostatnie wpisy">
        {posts.map((post: any) => (
          <BlogBanner key={post.id} post={post} />
        ))}
      </Section>
    </div>
  )
}

const Section = ({ title, children }: { title: string; children: React.ReactNode }) => {
  return (
    <div className="self-stretch py-16 inline-flex flex-col justify-start items-start gap-8 overflow-hidden">
      <div className="self-stretch px-4 flex flex-col justify-start items-center gap-2">
        <div className="w-full max-w-[1400px] inline-flex justify-center items-center gap-2.5">
          <h2 className="flex-1 justify-start text-color-brand-secondary text-2xl font-normal font-['Playfair_Display']">
            {title}
          </h2>
        </div>
      </div>
      <div className="self-stretch flex flex-col justify-center items-center gap-2">{children}</div>
    </div>
  )
}

const BlogBanner = ({ post }: { post: any }) => {
  return (
    <a
      href={`/posts/${post.slug}`}
      className="flex self-stretch px-4 py-4 bg-zinc-600 justify-center items-center gap-1 "
    >
      <div className="flex-1 flex flex-col justify-center items-center  max-w-[1400px]">
        <div className="self-stretch flex flex-col justify-start items-start">
          <div className="self-stretch inline-flex justify-start items-start gap-8 flex-wrap content-start">
            <div className="justify-start text-white/50 text-xs font-bold font-['Inter']">
              {new Date(post.publishedAt).toLocaleDateString('pl-PL')}
            </div>
          </div>
          <div className="self-stretch justify-start text-color-brand-white text-base font-bold font-['Inter']">
            {post.title}
          </div>
        </div>
        <div className="self-stretch inline-flex justify-start items-start gap-1 flex-wrap content-start">
          <div className="px-3 py-1 bg-rose-500 flex justify-center items-center gap-2.5">
            <div className="justify-start text-color-brand-white text-[8px] font-bold font-['Inter']">
              Tag1
            </div>
          </div>
        </div>
      </div>
    </a>
  )
}
