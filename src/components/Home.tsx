import { StatsBar } from './StatsBar'
import type { QuizMode } from '../types'

interface Props {
  solvedCount: number
  totalQuestions: number
  correctRate: number
  weakCount: number
  onStart: (mode: QuizMode) => void
  onReset: () => void
}

export function Home({ solvedCount, totalQuestions, correctRate, weakCount, onStart, onReset }: Props) {
  return (
    <div className="min-h-screen bg-white flex flex-col">
      {/* Header */}
      <div className="bg-navy-600 text-white px-5 pt-12 pb-8">
        <p className="text-xs font-medium tracking-widest text-blue-200 mb-1">憲法 / 人権</p>
        <h1 className="text-2xl font-bold leading-tight">人権演習</h1>
        <p className="text-sm text-blue-100 mt-1">全{totalQuestions}問の4択問題</p>
      </div>

      <div className="flex-1 px-5 py-6 space-y-5">
        {/* Stats */}
        <StatsBar solvedCount={solvedCount} totalQuestions={totalQuestions} correctRate={correctRate} />

        {/* Progress bar */}
        <div>
          <div className="flex justify-between text-xs text-slate-500 mb-1.5">
            <span>進捗</span>
            <span>{solvedCount} / {totalQuestions}問</span>
          </div>
          <div className="w-full bg-slate-100 rounded-full h-2.5">
            <div
              className="bg-navy-600 h-2.5 rounded-full transition-all duration-500"
              style={{ width: `${(solvedCount / totalQuestions) * 100}%` }}
            />
          </div>
        </div>

        {/* Buttons */}
        <div className="space-y-3 pt-2">
          <button
            onClick={() => onStart('all')}
            className="w-full bg-navy-600 text-white rounded-2xl py-4 text-base font-bold active:bg-navy-700 transition-colors"
          >
            全問演習
          </button>

          <button
            onClick={() => onStart('weak')}
            disabled={weakCount === 0}
            className="w-full bg-white text-navy-600 border-2 border-navy-600 rounded-2xl py-4 text-base font-bold active:bg-navy-50 transition-colors disabled:opacity-30 disabled:cursor-not-allowed"
          >
            苦手問題演習
            {weakCount > 0 && (
              <span className="ml-2 text-sm font-normal text-slate-500">（{weakCount}問）</span>
            )}
          </button>
        </div>

        {/* Category legend */}
        <div className="bg-slate-50 rounded-2xl p-4 border border-slate-100">
          <p className="text-xs font-semibold text-slate-600 mb-3">カテゴリー</p>
          <div className="flex flex-wrap gap-2">
            {['表現の自由', '信教の自由・政教分離', '法の下の平等', 'プライバシーの権利',
              '職業選択の自由', '生存権', '参政権', '思想・良心の自由', '人身の自由',
              '財産権', '自己決定権', '幸福追求権', '人権総論', '労働基本権', '教育を受ける権利'].map(cat => (
              <span key={cat} className="text-xs bg-white border border-slate-200 text-slate-600 rounded-full px-2.5 py-1">
                {cat}
              </span>
            ))}
          </div>
        </div>

        {/* Reset */}
        {solvedCount > 0 && (
          <button
            onClick={() => { if (confirm('学習データをリセットしますか？')) onReset() }}
            className="w-full text-slate-400 text-sm py-2 active:text-slate-600"
          >
            学習データをリセット
          </button>
        )}
      </div>
    </div>
  )
}
