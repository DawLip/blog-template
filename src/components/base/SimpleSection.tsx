import UIConfig from './UIConfig.json'

export default async function SimpleSection({ children }: { children: React.ReactNode }) {
  return (
    <div
      className={`self-stretch justify-center px-[${UIConfig.section.horizontalPadding}px] py-[${UIConfig.section.verticalPadding}px]`}
    >
      <div
        className={`flex-1 flex-col max-w-[${UIConfig.section.maxWidth}px]  justify-center items-center`}
      >
        {children}
      </div>
    </div>
  )
}
