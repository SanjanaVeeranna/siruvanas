import { CtaBand } from '../components/Sections'
import { Reveal, SectionHeading } from '../components/ui'
import { DEMOS } from '../data/content'
import { carousel, carouselItem, container, pageHead } from '../styles'
import DemoCard from '../components/DemoCard'
import LiveSites from '../components/SiteCard'

export default function Portfolio() {
  return (
    <>
      <section className={`${pageHead} pb-11 md:pb-28`}>
        <div className={container}>
          <SectionHeading eyebrow="Our work" title="Websites and invitations you can open" text="Real websites we have built, and sample invitations you can tap through." />
        </div>
        <div className={container}>
        <div className="mb-6 md:mb-10">
          <LiveSites />
        </div>
        <div className={carousel}>
          {Object.entries(DEMOS).map(([key, d], i) => (
            <Reveal key={key} delay={i * 0.1} className={carouselItem}>
              <DemoCard id={key} d={d} tall cta="View live demo" />
            </Reveal>
          ))}
        </div>
        </div>
        <p className="mt-8 text-center text-sm text-muted">More designs — business sites, engagements, anniversaries, housewarmings — coming soon. ♡</p>
      </section>
      <CtaBand />
    </>
  )
}
