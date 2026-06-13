export interface Question {
  id: string
  category: string
  text: string
  choices: string[]
  correctIndex: number
  explanation: string
  caseRef?: string
}

export interface QuestionRecord {
  attempts: number
  correct: number
  lastAnswered: number
}

export type Progress = Record<string, QuestionRecord>

export type QuizMode = 'all' | 'weak'
