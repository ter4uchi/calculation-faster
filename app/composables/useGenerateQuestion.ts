export type Difficulty = 'easy' | 'normal' | 'hard'
export type Operation = 'addition' | 'subtraction' | 'multiplication' | 'division'

export interface Question {
  operand1: number
  operand2: number
  operator: string
  answer: number
}

function randomInt(min: number, max: number): number {
  return Math.floor(Math.random() * (max - min + 1)) + min
}

const additionRange = {
  easy: { min: 1, max: 9 },
  normal: { min: 0, max: 19 },
  hard: { min: 0, max: 99 },
} as const

const subtractionRange = {
  easy: { min: 1, max: 9 },
  normal: { min: 0, max: 19 },
  hard: { min: 0, max: 99 },
} as const

function generateAddition(difficulty: Difficulty): Question {
  const { min, max } = additionRange[difficulty]
  const operand1 = randomInt(min, max)
  const operand2 = randomInt(min, max)
  return {
    operand1,
    operand2,
    operator: '+',
    answer: operand1 + operand2,
  }
}

const multiplicationRange = {
  easy: { min: 1, max: 9 },
  normal: { min: 1, max: 19 },
  hard: { min: 1, max: 99 },
} as const

const divisionRange = {
  easy: { min: 1, max: 9 },
  normal: { min: 1, max: 19 },
  hard: { min: 1, max: 99 },
} as const

function generateSubtraction(difficulty: Difficulty): Question {
  const { min, max } = subtractionRange[difficulty]
  const a = randomInt(min, max)
  const b = randomInt(min, max)
  const operand1 = Math.max(a, b)
  const operand2 = Math.min(a, b)
  return {
    operand1,
    operand2,
    operator: '-',
    answer: operand1 - operand2,
  }
}

function generateMultiplication(difficulty: Difficulty): Question {
  const { min, max } = multiplicationRange[difficulty]
  const operand1 = randomInt(min, max)
  const operand2 = randomInt(min, 9)
  return {
    operand1,
    operand2,
    operator: '×',
    answer: operand1 * operand2,
  }
}

function generateDivision(difficulty: Difficulty): Question {
  const { min, max } = divisionRange[difficulty]
  const divisor = randomInt(min, 9)
  const answer = randomInt(min, max)
  const operand1 = divisor * answer
  return {
    operand1,
    operand2: divisor,
    operator: '÷',
    answer,
  }
}

export function useGenerateQuestion() {
  function generate(operation: Operation, difficulty: Difficulty): Question {
    switch (operation) {
      case 'addition':
        return generateAddition(difficulty)
      case 'subtraction':
        return generateSubtraction(difficulty)
      case 'multiplication':
        return generateMultiplication(difficulty)
      case 'division':
        return generateDivision(difficulty)
    }
  }

  return { generate }
}
