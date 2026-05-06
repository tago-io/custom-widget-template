import { useRealtimeData } from '@tago-io/custom-widget-react'

const MIN_TEMP = 0
const MAX_TEMP = 40

export default function DataDisplay() {
  const { records } = useRealtimeData()
  const record = records[0]

  if (!record) {
    return (
      <div className="flex flex-col items-center justify-center gap-2 rounded-xl p-8 text-center bg-white border border-slate-200">
        <p className="text-xs font-mono tracking-wider uppercase text-slate-400">
          No data — assign variables in TagoIO
        </p>
      </div>
    )
  }

  const value = Number(record.value)
  const unit = record.unit ?? '°C'
  const pct = Math.min(Math.max(((value - MIN_TEMP) / (MAX_TEMP - MIN_TEMP)) * 100, 0), 100)

  return (
    <div className="rounded-xl bg-white border border-slate-200 p-6">
      <div className="flex items-center gap-1.5 mb-6">
        <div className="live-dot w-1.5 h-1.5 rounded-full bg-emerald-400" />
        <span className="text-xs font-mono tracking-wider text-emerald-500">LIVE</span>
        <span className="ml-auto text-xs font-mono text-slate-300">
          {new Date(record.time).toLocaleTimeString()}
        </span>
      </div>

      <div className="flex items-center gap-8">
        <div className="flex items-end gap-1 shrink-0">
          <span className="text-6xl font-semibold tabular-nums text-slate-800 leading-none">
            {isNaN(value) ? '—' : value.toFixed(1)}
          </span>
          <span className="text-2xl font-medium text-slate-400 mb-1">{unit}</span>
        </div>

        <div className="flex-1 flex flex-col gap-1.5">
          <div className="relative h-5 rounded-full overflow-hidden bg-slate-100">
            <div className="absolute inset-0 bg-gradient-to-r from-blue-500 to-red-500" />
            <div
              className="absolute inset-y-0 right-0 bg-white/70"
              style={{ width: `${100 - pct}%` }}
            />
          </div>
          <div className="flex justify-between text-xs font-mono text-slate-300">
            <span>{MIN_TEMP}{unit}</span>
            <span>{MAX_TEMP}{unit}</span>
          </div>
        </div>
      </div>
    </div>
  )
}
