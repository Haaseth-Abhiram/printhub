import { featureIcon } from '@/content/service-detail'

/** The service's real offerings from the catalogue, each with an outline icon. */
export function FeatureGrid({ features }: { features: string[] }) {
  return (
    <ul className="mt-6 grid gap-4 sm:grid-cols-2">
      {features.map((f) => {
        const Icon = featureIcon(f)
        return (
          <li
            key={f}
            className="group flex items-center gap-4 rounded-2xl border border-[#e2d8c9] bg-white p-5 transition-all duration-300 hover:-translate-y-[3px] hover:border-[#c4a46c] hover:shadow-[0_12px_26px_-16px_rgba(16,26,49,.3)]"
          >
            <span className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-[#f2ebe1] text-[#101a31] transition-colors duration-300 group-hover:bg-[#f2ebe1]">
              <Icon className="size-6" strokeWidth={1.6} />
            </span>
            <h3 className="text-base leading-snug font-bold text-[#101a31]">{f}</h3>
          </li>
        )
      })}
    </ul>
  )
}
