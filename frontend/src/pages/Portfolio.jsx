import { CtaBand } from '../components/Sections'
import { Reveal, SectionHeading } from '../components/ui'
import { DEMOS } from '../data/content'
import { carousel, carouselItem, container, pageHead } from '../styles'
import DemoCard from '../components/DemoCard'

export default function Portfolio() {
  return (
    <>
      <section className={`${pageHead} pb-11 md:pb-28`}>
        <div className={container}>
          <SectionHeading eyebrow="Our work" title="Invitations you can actually open" text="Every sample below is a working website — tap through it the way your guests would." />
        </div>
        <div className={container}>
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
