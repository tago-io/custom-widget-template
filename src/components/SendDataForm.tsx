import { useState } from 'react'
import { useSendData } from '@tago-io/custom-widget-react'

interface Props {
  variables: string[]
}

export default function SendDataForm({ variables }: Props) {
  const { sendData, isSending, error, reset } = useSendData()
  const [variable, setVariable] = useState('')
  const [value, setValue] = useState('')
  const [success, setSuccess] = useState(false)

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setSuccess(false)
    reset()
    await sendData({ variable, value })
    setSuccess(true)
    setValue('')
  }

  return (
    <div className="flex items-center gap-3 rounded-xl px-4 py-2.5 bg-white border border-slate-200">
      <span className="text-xs font-semibold tracking-widest uppercase text-slate-400 shrink-0">
        Send
      </span>
      <div className="w-px h-4 bg-slate-200 shrink-0" />

      <form onSubmit={handleSubmit} className="flex-1 flex items-center gap-3 min-w-0">
        <select
          value={variable}
          onChange={(e) => setVariable(e.target.value)}
          required
          className="flex-1 bg-transparent text-sm font-mono text-slate-700 focus:outline-none min-w-0 cursor-pointer"
        >
          <option value="" disabled>variable</option>
          {variables.map((v) => (
            <option key={v} value={v}>{v}</option>
          ))}
        </select>
        <div className="w-px h-4 bg-slate-200 shrink-0" />
        <input
          type="text"
          placeholder="value"
          value={value}
          onChange={(e) => setValue(e.target.value)}
          required
          className="flex-1 bg-transparent text-sm font-mono text-slate-700 placeholder:text-slate-300 focus:outline-none min-w-0"
        />
        <button
          type="submit"
          disabled={isSending}
          className="shrink-0 rounded-lg px-3 py-1 text-xs font-semibold text-white bg-blue-600 hover:bg-blue-500 transition-colors disabled:opacity-40 cursor-pointer"
        >
          {isSending ? '…' : 'Send'}
        </button>
      </form>

      {success && <span className="text-xs text-emerald-500 shrink-0">✓</span>}
      {error && <span className="text-xs text-red-400 shrink-0">✗</span>}
    </div>
  )
}
