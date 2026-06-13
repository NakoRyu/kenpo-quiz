import { useState, useCallback } from 'react'
import type { Progress, QuestionRecord } from '../types'

const STORAGE_KEY = 'kenpo_quiz_progress'

function load(): Progress {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    return raw ? (JSON.parse(raw) as Progress) : {}
  } catch {
    return {}
  }
}

function save(p: Progress) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(p))
}

export function useProgress() {
  const [progress, setProgress] = useState<Progress>(load)

  const record = useCallback((questionId: string, isCorrect: boolean) => {
    setProgress(prev => {
      const existing: QuestionRecord = prev[questionId] ?? { attempts: 0, correct: 0, lastAnswered: 0 }
      const next: Progress = {
        ...prev,
        [questionId]: {
          attempts: existing.attempts + 1,
          correct: existing.correct + (isCorrect ? 1 : 0),
          lastAnswered: Date.now(),
        },
      }
      save(next)
      return next
    })
  }, [])

  const reset = useCallback(() => {
    localStorage.removeItem(STORAGE_KEY)
    setProgress({})
  }, [])

  const totalAttempts = Object.values(progress).reduce((s, r) => s + r.attempts, 0)
  const totalCorrect = Object.values(progress).reduce((s, r) => s + r.correct, 0)
  const solvedCount = Object.keys(progress).length
  const correctRate = totalAttempts > 0 ? Math.round((totalCorrect / totalAttempts) * 100) : 0

  return { progress, record, reset, totalAttempts, totalCorrect, solvedCount, correctRate }
}
