import { LIVE_SITES } from '../data/content'
import { Icon, Reveal } from './ui'

// A real website we built: screenshot on top, opens the live site in a new tab.
function SiteCard({ s }) {
  return (
    <a
      href={s.url}
      target="_blank"
      rel="noreferrer"
      className="flex h-full flex-col overflow-hidden rounded-xl border-4 border-deep bg-paper text-center text-deep shadow-soft transition duration-500 active:scale-[.98] hover:-translate-y-2 md:rounded-[22px] md:border-8"
    >
      <img src={s.image} alt={`Screenshot of the ${s.name} website`} className="h-auto w-full" />
      <span className="flex flex-1 flex-col items-center justify-center gap-1 border-t-4 border-deep px-1 py-2 md:border-t-8 md:p-4">
        <span className="text-[.5rem] uppercase tracking-[.08em] md:text-xs md:tracking-[.22em]">{s.label}</span>
        <span className="font-serif text-[.9rem] leading-[1.1] font-bold text-mauve md:text-[1.9rem]">{s.name}</span>
        <span className="inline-flex items-center gap-1 border-b border-current pb-0.5 text-[.55rem] uppercase md:mt-2 md:gap-1.5 md:text-[.8rem] md:tracking-[.14em]">
          Visit <Icon name="arrow" size={12} />
        </span>
      </span>
    </a>
  )
}

// All live sites side by side, on phones too.
export default function LiveSites() {
  return (
    <div className="mx-auto grid max-w-[1000px] grid-cols-3 gap-2 md:gap-6">
      {LIVE_SITES.map((s, i) => (
        <Reveal key={s.url} delay={i * 0.1}>
          <SiteCard s={s} />
        </Reveal>
      ))}
    </div>
  )
}
