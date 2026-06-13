interface Props {
  total: number
  correct: number
  onHome: () => void
  onRetry: () => void
}

export function FinishScreen({ total, correct, onHome, onRetry }: Props) {
  const rate = Math.round((correct / total) * 100)

  const message =
    rate === 100 ? '完璧です！素晴らしい！' :
    rate >= 80 ? 'よくできました！' :
    rate >= 60 ? 'もう少しで合格ラインです' :
    '復習して再挑戦しましょう'

  return (
    <div className="min-h-screen bg-white flex flex-col items-center justify-center px-5 text-center">
      <div className="w-full max-w-sm space-y-6">
        <div>
          <div className="w-24 h-24 rounded-full bg-navy-50 flex items-center justify-center mx-auto mb-5">
            <span className="text-4xl">{rate >= 80 ? '🏆' : rate >= 60 ? '📖' : '💪'}</span>
          </div>
          <h2 className="text-2xl font-bold text-slate-800">セッション終了</h2>
          <p className="text-slate-500 text-sm mt-1">{message}</p>
        </div>

        <div className="bg-slate-50 rounded-3xl p-6 border border-slate-100 space-y-4">
          <div className="flex justify-between items-center">
            <span className="text-slate-500 text-sm">出題数</span>
            <span className="font-bold text-slate-800">{total}問</span>
          </div>
          <div className="flex justify-between items-center">
            <span className="text-slate-500 text-sm">正解数</span>
            <span className="font-bold text-emerald-600">{correct}問</span>
          </div>
          <div className="flex justify-between items-center">
            <span className="text-slate-500 text-sm">不正解数</span>
            <span className="font-bold text-red-500">{total - correct}問</span>
          </div>
          <div className="border-t border-slate-200 pt-4">
            <p className="text-slate-500 text-sm mb-1">正答率</p>
            <p className="text-5xl font-bold text-navy-600">{rate}<span className="text-2xl">%</span></p>
          </div>
        </div>

        <div className="space-y-3">
          <button
            onClick={onRetry}
            className="w-full bg-navy-600 text-white rounded-2xl py-4 text-base font-bold active:bg-navy-700 transition-colors"
          >
            もう一度演習する
          </button>
          <button
            onClick={onHome}
            className="w-full bg-white text-navy-600 border-2 border-navy-600 rounded-2xl py-4 text-base font-bold active:bg-navy-50 transition-colors"
          >
            ホームへ戻る
          </button>
        </div>
      </div>
    </div>
  )
}
