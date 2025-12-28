import Link from "next/link";

export default async function Button({ label, href, colorVariant="primary" }: { label: string; href: string; colorVariant?: string }) {
    return (
        <Link
            href={href}
            className={`w-full max-w-[1024px] py-8 bg-brand-bg rounded outline outline-4 outline-offset-[-4px] inline-flex justify-center items-center gap-2.5`}
			style={{
				outlineColor:  `var(--color-brand-${colorVariant})`
			}}
        >
            <div className="justify-start text-brand-white text-2xl font-bold font-['Inter']">
                {label}
            </div>
        </Link>
    )
}
