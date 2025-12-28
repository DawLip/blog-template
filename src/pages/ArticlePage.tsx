import React from 'react'
import { RichText } from '@payloadcms/richtext-lexical/react'

export default async function ArticlePage({ post }: { post: any; }) {
  return (
    <div className="flex-col">
      <PostHeader post={post} />
      <PostContent post={post} />
    </div>
  )
}

type TagType = { name: string }
type PostType = { title: string; publishedAt: string; tags?: TagType[]; content?: unknown }

const PostHeader = ({ post }: { post: PostType }) => {
  const publishedDate = new Date(post.publishedAt).toLocaleDateString('pl-PL', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  })

  return (
    <div className="self-stretch px-4 py-16 inline-flex flex-col justify-start items-center gap-8 overflow-hidden bg-color-brand-secondary">
      <div className="w-full max-w-[600px] flex flex-col justify-start items-start gap-2">
        <div className="self-stretch justify-start text-white/50 text-xs font-bold font-['Inter']">
          {publishedDate}
        </div>
        <div className="self-stretch justify-start text-color-brand-white text-2xl font-bold font-['Inter']">
          {post.title}
        </div>
        <div className="self-stretch inline-flex justify-start items-start gap-2 flex-wrap content-start">
          {post.tags?.map((tag, i) => <Tag key={i} name={tag.name} />) ?? []}
        </div>
      </div>
    </div>
  )
}

const PostContent = ({ post }: { post: any }) => (
  <div className="self-stretch px-4 py-16 inline-flex flex-col justify-start items-center gap-8">
    <div className="w-full max-w-[600px] flex flex-col justify-start items-start gap-4">
      {post.content ? <RichText data={post.content} /> : <p>Brak treści</p>}
    </div>
  </div>
)

const Tag = ({ name }: { name: string }) => (
  <div className="px-4 py-1 bg-rose-500 flex justify-center items-center gap-2.5 rounded-md">
    <div className="justify-start text-white text-xs font-bold font-['Inter']">{name}</div>
  </div>
)
