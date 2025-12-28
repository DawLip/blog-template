import LR from '@/components/base/LR'
import SimpleSection from '@/components/base/SimpleSection'
import Button from '@/components/inputs/Button'
import Image from 'next/image'
import Link from 'next/link'
import React from 'react'
export const dynamic = 'force-dynamic'

export default async function HomePage({ posts }: { posts: any[] }) {
    return (
        <div className="twp flex flex-col w-full items-center gap-8">
            <HeroSection />
            <SimpleSection title="Najciekawsze artykuły">
                <div className="flex-col">
                    <LR src="/biohaking1.png" R>
                        <LR_HPL
                            h="Czym jest biohaking?"
                            p="Biohacking to świadome zarządzanie energią, koncentracją i regeneracją w oparciu o to, jak naprawdę działa organizm. Zamiast obietnic „szybkiej formy” skupia się na śnie, rytmach biologicznych, stresie i codziennych nawykach. W Deep-Flow traktujemy biohacking jako narzędzie do długofalowej sprawności psychicznej i fizycznej. Bez magii, bez ekstremów — za to z wiedzą, którą możesz realnie wdrożyć."
                            link="Więcej o biohackingu"
                            href="/biohaking"
                        />
                    </LR>
                    <LR src="/biohaking2.png" L>
                        <LR_HPL
                            h="Jak myśleć o biohakingu?"
                            p="Biohacking to proces testowania, obserwacji i świadomych korekt. Nie chodzi o perfekcję, lecz o zauważanie sygnałów z ciała i reagowanie na nie w odpowiednim momencie. Małe zmiany w śnie, odżywianiu czy ekspozycji na bodźce potrafią znacząco wpłynąć na energię i fokus. W Deep-Flow dowiesz się, jak wyciągać wnioski i budować własny system, zamiast kopiować cudze schematy."
                            link="Więcej o biohackingu"
                            href="/biohaking"
                        />
                    </LR>
                </div>
            </SimpleSection>
            <SimpleSection title="Ostatnie wpisy">
                {posts.map((post: any) => (
                    <BlogBanner key={post.id} post={post} />
                ))}
            </SimpleSection>
        </div>
    )
}
const LR_HPL = ({ h, p, link, href }: { h: string; p: React.ReactNode; link: string; href: string }) => {
    return (
        <div className='gap-4 flex-col'>
            <h3 className='text-brand-primary text-2xl font-bold'>{h}</h3>
            <p>{p}</p>
            <Link href={href} className="text-brand-primary text-2xl font-normal font-['Inter'] underline">{link}</Link>
        </div>
    )
}

const HeroSection = () => {
    return (
        <div className="self-stretch px-16 inline-flex justify-center items-end gap-16 overflow-hidden bg-brand-bg">
            <div className="flex-1 self-stretch max-w-[1024px] flex justify-start items-end gap-8">
                <div className="flex-1 self-stretch max-w-[1024px] min-w-[560px] py-16 inline-flex flex-col justify-between items-start gap-8">
                    <div className="w-full max-w-[1024px] flex flex-col justify-start items-start gap-8">
                        <div className="self-stretch justify-start text-brand-white text-6xl font-normal font-['Kumbh_Sans']">
                            Wejdź na wyższy poziom
                        </div>
                        <div className="self-stretch justify-start inline text-brand-white text-3xl font-normal font-['Inter']">
                            Łączymy wiedzę z psychologii , neurobiologii i zdrowia , aby pomagać Ci
                            pracować, trenować i żyć na własnych zasadach.
                        </div>
                    </div>
                    <div className="self-stretch flex flex-col justify-start items-center gap-8">
                        <Button label="Zobacz od czego zacząć" href="/biohaking" />
                        <Button
                            label="Najciekawsze artykuły"
                            href="/najciekawsze-artykuly"
                            colorVariant="secondary"
                        />
                    </div>
                </div>
                <div className="pb-20">
                    <Image src="/progress.png" alt="Progress" width={400} height={400} />
                </div>
            </div>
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
            <div className="self-stretch flex flex-col justify-center items-center gap-2">
                {children}
            </div>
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
