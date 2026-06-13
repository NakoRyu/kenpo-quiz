import { useState } from 'react'
import type { Question } from '../types'

interface Props {
  question: Question
  questionNumber: number
  total: number
  onAnswer: (isCorrect: boolean) => void
  onNext: () => void
  onQuit: () => void
}

type State = 'answering' | 'answered'

export function QuizScreen({ question, questionNumber, total, onAnswer, onNext, onQuit }: Props) {
  const [state, setState] = useState<State>('answering')
  const [selected, setSelected] = useState<number | null>(null)

  function handleSelect(index: number) {
    if (state !== 'answering') return
    setSelected(index)
    setState('answered')
    onAnswer(index === question.correctIndex)
  }

  function handleNext() {
    setState('answering')
    setSelected(null)
    onNext()
  }

  const isCorrect = selected === question.correctIndex

  return (
    <div className="min-h-screen bg-white flex flex-col">
      {/* Header */}
      <div className="sticky top-0 bg-white border-b border-slate-100 px-4 py-3 flex items-center gap-3 z-10">
        <button onClick={onQuit} className="text-slate-400 p-1 -ml-1 active:text-slate-600">
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>
        <div className="flex-1">
          <div className="flex justify-between text-xs text-slate-500 mb-1">
            <span className="font-medium">{question.category}</span>
            <span>{questionNumber} / {total}</span>
          </div>
          <div className="w-full bg-slate-100 rounded-full h-1.5">
            <div
              className="bg-navy-600 h-1.5 rounded-full transition-all duration-300"
              style={{ width: `${(questionNumber / total) * 100}%` }}
            />
          </div>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto px-4 py-5 flex flex-col gap-4">
        {/* Question */}
        <div className="bg-slate-50 rounded-2xl p-4 border border-slate-100">
          <p className="text-sm font-medium text-navy-600 mb-2">問題 {questionNumber}</p>
          <p className="text-[15px] leading-relaxed text-slate-800">{question.text}</p>
        </div>

        {/* Choices */}
        <div className="space-y-2.5">
          {question.choices.map((choice, i) => {
            let style = 'bg-white border-2 border-slate-200 text-slate-700'
            if (state === 'answered') {
              if (i === question.correctIndex) {
                style = 'bg-emerald-50 border-2 border-emerald-400 text-emerald-800'
              } else if (i === selected) {
                style = 'bg-red-50 border-2 border-red-400 text-red-800'
              } else {
                style = 'bg-white border-2 border-slate-100 text-slate-400'
              }
            }
            return (
              <button
                key={i}
                onClick={() => handleSelect(i)}
                disabled={state === 'answered'}
                className={`w-full text-left rounded-2xl px-4 py-3.5 text-[14px] leading-snug font-medium transition-all active:scale-[0.98] ${style}`}
              >
                <span className="inline-block w-6 h-6 rounded-full border border-current text-center text-xs leading-6 mr-2.5 shrink-0 align-middle">
                  {['ア', 'イ', 'ウ', 'エ'][i]}
                </span>
                <span className="align-middle">{choice}</span>
              </button>
            )
          })}
        </div>

        {/* Result + Explanation */}
        {state === 'answered' && (
          <div className={`rounded-2xl p-4 border ${isCorrect ? 'bg-emerald-50 border-emerald-200' : 'bg-red-50 border-red-200'}`}>
            <p className={`text-lg font-bold mb-3 ${isCorrect ? 'text-emerald-700' : 'text-red-700'}`}>
              {isCorrect ? '✓ 正解！' : '✗ 不正解'}
            </p>
            {!isCorrect && (
              <p className="text-sm text-slate-600 mb-3">
                正解：<span className="font-semibold text-emerald-700">{['ア', 'イ', 'ウ', 'エ'][question.correctIndex]}）{question.choices[question.correctIndex]}</span>
              </p>
            )}
            <div className="border-t border-slate-200 pt-3 mt-3">
              <p className="text-xs font-semibold text-slate-500 mb-1.5">解説</p>
              <p className="text-sm text-slate-700 leading-relaxed">{question.explanation}</p>
              {question.caseRef && (
                <p className="text-xs text-slate-400 mt-2 italic">📚 {question.caseRef}</p>
              )}
            </div>
          </div>
        )}
      </div>

      {/* Next button */}
      {state === 'answered' && (
        <div className="sticky bottom-0 bg-white border-t border-slate-100 px-4 py-4">
          <button
            onClick={handleNext}
            className="w-full bg-navy-600 text-white rounded-2xl py-4 text-base font-bold active:bg-navy-700 transition-colors"
          >
            次の問題へ →
          </button>
        </div>
      )}
    </div>
  )
}
