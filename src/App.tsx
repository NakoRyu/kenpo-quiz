import { useState, useMemo } from 'react'
import { Analytics } from '@vercel/analytics/react'
import { questions } from './data/questions'
import { useProgress } from './hooks/useProgress'
import { Home } from './components/Home'
import { QuizScreen } from './components/QuizScreen'
import { FinishScreen } from './components/FinishScreen'
import type { QuizMode } from './types'

type Screen = 'home' | 'quiz' | 'finish'

const WEAK_THRESHOLD = 0.6

function shuffle<T>(arr: T[]): T[] {
  const a = [...arr]
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[a[i], a[j]] = [a[j], a[i]]
  }
  return a
}

export default function App() {
  const { progress, record, reset, solvedCount, correctRate } = useProgress()
  const [screen, setScreen] = useState<Screen>('home')
  const [queue, setQueue] = useState(questions)
  const [qIndex, setQIndex] = useState(0)
  const [sessionCorrect, setSessionCorrect] = useState(0)

  const weakCount = useMemo(() => {
    return questions.filter(q => {
      const r = progress[q.id]
      return r && r.attempts > 0 && r.correct / r.attempts < WEAK_THRESHOLD
    }).length
  }, [progress])

  function startQuiz(mode: QuizMode) {
    let pool = questions
    if (mode === 'weak') {
      const weak = questions.filter(q => {
        const r = progress[q.id]
        return r && r.attempts > 0 && r.correct / r.attempts < WEAK_THRESHOLD
      })
      pool = weak.length > 0 ? weak : questions
    }
    setQueue(shuffle(pool))
    setQIndex(0)
    setSessionCorrect(0)
    setScreen('quiz')
  }

  function handleAnswer(isCorrect: boolean) {
    record(queue[qIndex].id, isCorrect)
    if (isCorrect) setSessionCorrect(c => c + 1)
  }

  function handleNext() {
    if (qIndex + 1 >= queue.length) {
      setScreen('finish')
    } else {
      setQIndex(i => i + 1)
    }
  }

  if (screen === 'quiz' && queue.length > 0) {
    return (
      <>
        <QuizScreen
          key={queue[qIndex].id}
          question={queue[qIndex]}
          questionNumber={qIndex + 1}
          total={queue.length}
          onAnswer={handleAnswer}
          onNext={handleNext}
          onQuit={() => setScreen('home')}
        />
        <Analytics />
      </>
    )
  }

  if (screen === 'finish') {
    return (
      <>
        <FinishScreen
          total={queue.length}
          correct={sessionCorrect}
          onHome={() => setScreen('home')}
          onRetry={() => startQuiz('all')}
        />
        <Analytics />
      </>
    )
  }

  return (
    <>
      <Home
        solvedCount={solvedCount}
        totalQuestions={questions.length}
        correctRate={correctRate}
        weakCount={weakCount}
        onStart={startQuiz}
        onReset={reset}
      />
      <Analytics />
    </>
  )
}
