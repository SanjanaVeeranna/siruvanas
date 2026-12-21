import { CtaBand, Faq, PackageCards } from '../components/Sections'
import { SectionHeading } from '../components/ui'
import { container, pageHead } from '../styles'

export default function Packages() {
  return (
    <>
      <section className={`${pageHead} pb-11 md:pb-28`}>
        <div className={container}>
          <SectionHeading eyebrow="Packages" title="Simple packages, clear scope" text="Pick for your business or your celebration. Revisions, delivery time and hosting are agreed clearly before we begin." />
        </div>
        <div className={container}>
          <PackageCards showNotes />
        </div>
      </section>
      <Faq />
      <CtaBand />
    </>
  )
}
