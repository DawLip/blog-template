import Logo from '../icons/logo';

export default async function Footer({}) {
  return (
    <div className="flex-1 flex-col justify-start items-start">
      <div
        className={`flex-1 self-stretch px-4 py-16 bg-brand-bg flex justify-start items-start gap-8 overflow-hidden md:flex-row flex-col`}
      >
        <FooterSection>
          <Logo className="w-full h-auto" />
        </FooterSection>
        <FooterSection title="Najpopularniejsze">
          <FooterSectionItem>test</FooterSectionItem>
          <FooterSectionItem>test</FooterSectionItem>
          <FooterSectionItem>test</FooterSectionItem>
        </FooterSection>
        <FooterSection title="Tutaj zacznij">
          <FooterSectionItem>test</FooterSectionItem>
          <FooterSectionItem>test</FooterSectionItem>
          <FooterSectionItem>test</FooterSectionItem>
        </FooterSection>
        <FooterSection title="Menu">
          <FooterSectionItem>Start</FooterSectionItem>
          <FooterSectionItem>Biohaking</FooterSectionItem>
          <FooterSectionItem>Psychologia</FooterSectionItem>
          <FooterSectionItem>Zdrowie</FooterSectionItem>
        </FooterSection>
      </div>
      <div className="self-stretch h-8 py-1.5 bg-black inline-flex justify-center items-center gap-2.5 overflow-hidden">
        <div className="justify-start gap-1">
          <span className="text-brand-white text-xs font-normal font-['Inter']">
            Created by
          </span>
          <span className="text-brand-white text-xs font-bold font-['Inter']">
            Dawid Lipiński
          </span>
        </div>
      </div>
    </div>
  )
}

const FooterSection = ({ title, children }: { title?: string; children: React.ReactNode }) => (
  <div className="flex flex-1 flex-col justify-start items-start gap-4">
    {title && (
      <div className="justify-start  text-brand-white text-3xl font-normal font-['Playfair_Display']">
        {title}
      </div>
    )}
    <div className="flex-col flex-1 self-stretch justify-start items-start gap-2">{children}</div>
  </div>
)

const FooterSectionItem = ({ children }: { children: React.ReactNode }) => (
  <div className="justify-start text-white/60 text-base font-bold font-['Inter']">{children}</div>
)
