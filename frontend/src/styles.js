// Reusable Tailwind class recipes for patterns repeated across pages.

export const container = 'mx-auto w-[min(1160px,92%)]'
export const narrow = 'mx-auto w-[min(820px,92%)]'
export const section = 'relative py-11 md:py-28'
export const sectionTight = 'relative pt-2 pb-11 md:pb-28'
export const tint = 'bg-ivory2'
export const grid3 = 'grid grid-cols-1 gap-4 sm:grid-cols-2 md:gap-6 lg:grid-cols-3'
// Mobile: swipeable row that peeks the next card. Desktop: normal grid.
export const carousel =
  '-mx-[4.35%] flex snap-x snap-mandatory gap-4 overflow-x-auto px-[4.35%] pt-2 pb-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden md:mx-0 md:grid md:grid-cols-2 md:gap-6 md:overflow-visible md:px-0 md:pt-0 md:pb-0 lg:grid-cols-3'
export const carouselItem = 'w-[78%] shrink-0 snap-center sm:w-[60%] md:w-auto'

export const pageHead = 'pt-24 pb-2 md:pt-40 md:pb-8'

export const eyebrow = 'mb-3 inline-flex items-center gap-2 text-[.7rem] md:mb-5 md:gap-2.5 md:text-[.82rem] font-medium uppercase tracking-[.22em] text-rose'
export const card = 'h-full rounded-[18px] border border-line bg-paper p-5 shadow-soft md:rounded-[22px] md:p-8'

const btnBase =
  'inline-flex cursor-pointer items-center justify-center gap-2 rounded-full border px-6 py-3 text-[.8rem] font-medium uppercase tracking-[.06em] md:px-8 md:py-3.5 md:text-[.92rem] transition duration-300 hover:-translate-y-0.5 hover:shadow-soft active:scale-95 disabled:cursor-wait disabled:opacity-60 disabled:hover:translate-y-0'
export const btn = `${btnBase} border-mauve bg-mauve text-paper hover:bg-deep`
export const btnOutline = `${btnBase} border-mauve bg-transparent text-mauve hover:bg-mauve hover:text-paper`
export const btnLight = `${btnBase} border-paper bg-paper text-mauve hover:bg-blush hover:text-deep`
export const btnSmall = '!px-5 !py-2.5 !text-[.8rem]'

export const label = 'grid gap-1 text-[.75rem] font-medium uppercase tracking-[.08em] text-deep md:gap-1.5 md:text-[.85rem]'
export const field =
  'w-full rounded-xl border border-line bg-ivory px-4 py-3 text-base font-light normal-case tracking-normal text-ink transition focus:border-rose focus:outline-none focus:ring-4 focus:ring-rose/20'
