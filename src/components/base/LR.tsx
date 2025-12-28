import Image from 'next/image'

export default function LR({
    children,
    src,
    R = false,
    L = false,
}: {
    children: React.ReactNode
    src: string
    R?: boolean
    L?: boolean
}) {
    return (
        <div className="w-full max-w-[1024px] inline-flex justify-start items-start flex-wrap content-start">
            {R && (
                <Image
                    className="flex-1 h-[649px] min-w-64 min-h-80 relative"
                    src={src}
                    alt="Biohaking"
                    width={512}
                    height={649}
                />
            )}
            <div className="flex-1 min-w-64 py-16 inline-flex flex-col justify-center items-center gap-4">
                <div style={{ paddingRight: R ? '0' : '32px', paddingLeft: L ? '0' : '32px' }} className='flex-col'>
                    {children}
                </div>
            </div>
            {L && (
                <Image
                    className="flex-1 h-[649px] min-w-64 min-h-80 relative"
                    src={src}
                    alt="Biohaking"
                    width={512}
                    height={649}
                />
            )}
        </div>
    )
}
