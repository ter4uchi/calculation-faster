<template>
  <div class="relative flex flex-col items-center justify-center min-h-screen gap-6">
    <NuxtLink to="/" class="absolute top-4 right-4 text-3xl text-gray-400 hover:text-gray-700">✕</NuxtLink>
    <p class="text-sm text-gray-500">第 {{ currentIndex + 1 }} 問 / {{ totalQuestions }} 問</p>
    <p class="text-4xl font-bold">
      {{ currentQuestion.operand1 }} × {{ currentQuestion.operand2 }} =
    </p>
    <input
      ref="inputRef"
      v-model="userInput"
      type="number"
      class="border-2 border-gray-300 rounded-lg px-4 py-2 text-3xl text-center w-48 focus:outline-none focus:border-blue-500"
      @keydown.enter="submitAnswer"
    />
    <button
      class="bg-blue-500 text-white px-6 py-2 rounded-lg text-lg hover:bg-blue-600"
      @click="submitAnswer"
    >
      回答
    </button>
  </div>
</template>

<script setup lang="ts">
import type { Question } from '~/composables/useGenerateQuestion'
import type { AnswerRecord } from '~/composables/useDrillResult'

const route = useRoute()
const difficulty = computed(() => {
  const d = route.query.difficulty as string
  return (['easy', 'normal', 'hard'].includes(d) ? d : 'normal') as import('~/composables/useGenerateQuestion').Difficulty
})

const totalQuestions = 15
const { generate } = useGenerateQuestion()

const questions: Question[] = Array.from({ length: totalQuestions }, () =>
  generate('multiplication', difficulty.value)
)

const currentIndex = ref(0)
const currentQuestion = computed(() => questions[currentIndex.value])
const userInput = ref('')
const inputRef = ref<HTMLInputElement | null>(null)
const answers: AnswerRecord[] = []
const startTime = Date.now()

const drillResult = useDrillResult()

function submitAnswer() {
  if (userInput.value === '') return

  const userAnswer = Number(userInput.value)
  answers.push({
    question: currentQuestion.value,
    userAnswer,
    isCorrect: userAnswer === currentQuestion.value.answer,
  })

  if (currentIndex.value + 1 < totalQuestions) {
    currentIndex.value++
    userInput.value = ''
    nextTick(() => inputRef.value?.focus())
  } else {
    drillResult.value = {
      answers,
      elapsedMs: Date.now() - startTime,
    }
    navigateTo('/multiplication/result')
  }
}

onMounted(() => inputRef.value?.focus())
</script>
