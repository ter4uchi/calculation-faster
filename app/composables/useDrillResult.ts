import type { Question } from './useGenerateQuestion'

export interface AnswerRecord {
  question: Question
  userAnswer: number | null
  isCorrect: boolean
}

export interface DrillResult {
  answers: AnswerRecord[]
  elapsedMs: number
}

export function useDrillResult() {
  return useState<DrillResult | null>('drillResult', () => null)
}
