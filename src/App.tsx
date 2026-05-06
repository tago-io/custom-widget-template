import { useWidget } from "@tago-io/custom-widget-react";

import DataDisplay from "./components/DataDisplay";
import SendDataForm from "./components/SendDataForm";

export default function App() {
  const { isLoading, variables } = useWidget()

  if (isLoading) {
    return (
      <div className="flex flex-col items-center justify-center h-screen gap-3 bg-slate-100">
        <div className="flex gap-1.5">
          {[0, 1, 2].map((i) => (
            <div key={i} className={`bounce-dot-${i} w-1.5 h-1.5 rounded-full bg-blue-400`} />
          ))}
        </div>
        <span className="text-xs font-mono tracking-widest uppercase text-slate-400">
          connecting
        </span>
      </div>
    )
  }

  return (
    <div className="flex flex-col h-screen overflow-hidden bg-slate-100">
      <div className="flex-1 overflow-auto p-3 pb-2">
        <DataDisplay />
      </div>
      <div className="shrink-0 p-3 pt-0">
        <SendDataForm variable={variables[0]?.variable ?? ''} />
      </div>
    </div>
  )
}
