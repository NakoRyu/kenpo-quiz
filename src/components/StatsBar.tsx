interface Props {
  solvedCount: number
  totalQuestions: number
  correctRate: number
}

export function StatsBar({ solvedCount, totalQuestions, correctRate }: Props) {
  return (
    <div className="flex gap-3 justify-center">
      <div className="flex-1 bg-slate-50 rounded-2xl p-4 text-center border border-slate-100">
        <p className="text-2xl font-bold text-navy-600">{solvedCount}</p>
        <p className="text-xs text-slate-500 mt-0.5">解いた問題</p>
        <p className="text-xs text-slate-400">/ {totalQuestions}問</p>
      </div>
      <div className="flex-1 bg-slate-50 rounded-2xl p-4 text-center border border-slate-100">
        <p className="text-2xl font-bold text-navy-600">{correctRate}<span className="text-base font-normal">%</span></p>
        <p className="text-xs text-slate-500 mt-0.5">正答率</p>
        <p className="text-xs text-slate-400">全回答</p>
      </div>
    </div>
  )
}
