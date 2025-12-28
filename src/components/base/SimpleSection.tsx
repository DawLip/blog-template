import CenterWrapper from './CenterWrapper'

export default async function SimpleSection({
    title,
    children,
}: {
    title: string
    children: React.ReactNode
}) {
    return (
        <div className="self-stretch py-16 inline-flex flex-col justify-start items-start gap-8 overflow-hidden">
            <CenterWrapper>
                <h2 className="flex-1 justify-start text-color-brand-secondary text-2xl font-normal font-['Playfair_Display']">
                    {title}
                </h2>
            </CenterWrapper>
            <CenterWrapper>{children}</CenterWrapper>
        </div>
    )
}


