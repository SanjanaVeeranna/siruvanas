import { Link } from 'react-router-dom'
import { Icon } from './ui'

export default function DemoCard({ id, d, tall = false, cta = 'Open demo' }) {
  return (
    <Link
      to={`/demo/${id}`}
      className={`theme-${d.theme} relative flex flex-col items-center justify-end gap-1 overflow-hidden rounded-[18px] bg-linear-to-br from-(--t1) to-(--t2) p-6 md:rounded-[22px] md:p-8 text-center text-deep shadow-soft transition duration-500 active:scale-[.98] before:pointer-events-none before:absolute before:inset-3.5 before:rounded-[14px] before:border before:border-white/70 hover:-translate-y-2 hover:-rotate-[.4deg] ${
        tall ? 'min-h-[300px] md:min-h-[420px]' : 'min-h-[250px] md:min-h-[340px]'
      }`}
    >
      <span className="absolute top-6 text-[.7rem] md:top-8 md:text-xs uppercase tracking-[.22em]">{d.label}</span>
      <span className="font-serif text-[1.15rem] italic">{d.kicker}</span>
      <span className="mb-2 font-serif text-[1.85rem] leading-[1.1] md:text-[2.3rem] font-bold text-mauve">{d.names}</span>
      <span className="text-sm tracking-[.06em]">{d.dateText}</span>
      {tall && <span className="text-sm tracking-[.06em]">{d.place}</span>}
      <span className="mt-3 inline-flex md:mt-5 items-center gap-1.5 border-b border-current pb-0.5 text-[.8rem] uppercase tracking-[.14em]">
        {cta} <Icon name="arrow" size={16} />
      </span>
    </Link>
  )
}
