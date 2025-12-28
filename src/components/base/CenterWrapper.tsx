import UIConfig from './UIConfig.json'


export default function CenterWrapper({ children }) {
    return (
        <div className="self-stretch px-4 flex flex-col justify-start items-center gap-2">
            <div
                className={`w-full max-w-[${UIConfig.section.maxWidth}px] inline-flex justify-center items-center gap-2.5`}
            >
                {children}
            </div>
        </div>
    )
}