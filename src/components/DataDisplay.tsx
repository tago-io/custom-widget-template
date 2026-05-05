import type { TDataRecord } from '@tago-io/custom-widget-react'

interface Props {
  records: TDataRecord[]
}

export default function DataDisplay({ records }: Props) {
  if (records.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center gap-2 rounded-xl p-8 text-center bg-white border border-slate-200">
        <p className="text-xs font-mono tracking-wider uppercase text-slate-400">
          No data — assign variables in TagoIO
        </p>
      </div>
    )
  }

  return (
    <div className="rounded-xl overflow-hidden bg-white border border-slate-200">
      <div className="flex items-center justify-between px-4 py-2.5 border-b border-slate-100">
        <span className="text-xs font-semibold tracking-widest uppercase text-slate-400">
          Variables
        </span>
        <div className="flex items-center gap-1.5">
          <div className="live-dot w-1.5 h-1.5 rounded-full bg-emerald-400" />
          <span className="text-xs font-mono tracking-wider text-emerald-500">LIVE</span>
        </div>
      </div>

      {records.map((record, i) => (
        <div
          key={record.id}
          className={`flex items-center gap-3 px-4 py-3 hover:bg-slate-50 transition-colors ${i < records.length - 1 ? 'border-b border-slate-100' : ''}`}
        >
          <span className="flex-1 text-sm font-medium text-slate-700 truncate">
            {record.variable}
          </span>
          <span className="font-mono text-sm tabular-nums text-blue-600">
            {String(record.value ?? '—')}
            {record.unit && (
              <span className="ml-1 text-xs text-blue-400">{record.unit}</span>
            )}
          </span>
          <span className="text-xs font-mono w-28 text-right shrink-0 text-slate-300">
            {new Date(record.time).toLocaleTimeString()}
          </span>
        </div>
      ))}
    </div>
  )
}
