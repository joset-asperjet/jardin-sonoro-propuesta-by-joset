import { Waveform } from './waveform'

export function QuoteCard({
  lead,
  highlight,
}: {
  lead: string
  highlight: string
}) {
  return (
    <div className="flex items-start gap-4 rounded-2xl border border-border bg-card/60 p-5">
      <div className="mt-1 shrink-0 text-primary">
        <Waveform playing bars={7} className="h-8" />
      </div>
      <p className="text-pretty text-[15px] leading-relaxed text-muted-foreground">
        {lead} <span className="font-medium text-primary">{highlight}</span>
      </p>
    </div>
  )
}
