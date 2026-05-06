import { useState } from 'react'
import { useSendData } from '@tago-io/custom-widget-react'

interface Props {
  variable: string
}

export default function SendDataForm({ variable }: Props) {
  const { sendData, isSending, error } = useSendData()
  const [value, setValue] = useState('')

  async function handleSend() {
    if (!value.trim()) return
    await sendData({ variable, value })
    setValue('')
  }

  return (
    <div className="flex items-center gap-3 rounded-xl px-4 py-2.5 bg-white border border-slate-200">
      <span className="text-xs font-semibold tracking-widest uppercase text-slate-400 shrink-0">
        Send
      </span>
      <div className="w-px h-4 bg-slate-200 shrink-0" />
      <input
        type="number"
        placeholder="value"
        value={value}
        onChange={(e) => setValue(e.target.value)}
        className="flex-1 bg-transparent text-sm font-mono text-slate-700 placeholder:text-slate-300 focus:outline-none min-w-0"
      />
      <button
        type="button"
        onClick={handleSend}
        disabled={isSending}
        className="shrink-0 rounded-lg px-3 py-1 text-xs font-semibold text-white bg-blue-600 hover:bg-blue-500 transition-colors disabled:opacity-40 cursor-pointer"
      >
        {isSending ? '…' : 'Send'}
      </button>
      {error && <span className="text-xs text-red-400 shrink-0">✗</span>}
    </div>
  )
}
