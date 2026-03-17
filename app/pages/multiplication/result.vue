<template>
  <div class="flex flex-col items-center min-h-screen py-10 gap-6">
    <h1 class="text-3xl font-bold">掛け算 - 結果</h1>

    <div v-if="result" class="w-full max-w-md">
      <p class="text-center text-lg mb-4">
        タイム: {{ formattedTime }} ／ 正解: {{ correctCount }} / {{ result.answers.length }} 問
      </p>

      <table class="w-full text-lg">
        <thead>
          <tr class="border-b-2">
            <th class="py-2 text-left">#</th>
            <th class="py-2 text-left">問題</th>
            <th class="py-2 text-right">あなたの答え</th>
            <th class="py-2 text-right">正解</th>
            <th class="py-2 text-center">結果</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="(record, i) in result.answers" :key="i" class="border-b">
            <td class="py-2">{{ i + 1 }}</td>
            <td class="py-2">{{ record.question.operand1 }} × {{ record.question.operand2 }}</td>
            <td class="py-2 text-right">{{ record.userAnswer }}</td>
            <td class="py-2 text-right">{{ record.question.answer }}</td>
            <td class="py-2 text-center text-xl">
              <span v-if="record.isCorrect" class="text-red-500">○</span>
              <span v-else class="text-blue-500">×</span>
            </td>
          </tr>
        </tbody>
      </table>

      <div class="flex justify-center mt-6">
        <NuxtLink to="/" class="bg-gray-500 text-white px-6 py-2 rounded-lg hover:bg-gray-600">
          ホームに戻る
        </NuxtLink>
      </div>
    </div>

    <div v-else class="text-gray-500">
      <p>結果データがありません。</p>
      <NuxtLink to="/" class="text-blue-500 underline">ホームに戻る</NuxtLink>
    </div>
  </div>
</template>

<script setup lang="ts">
const result = useDrillResult()

const correctCount = computed(() =>
  result.value?.answers.filter(a => a.isCorrect).length ?? 0
)

const formattedTime = computed(() => {
  if (!result.value) return ''
  const totalSec = Math.floor(result.value.elapsedMs / 1000)
  const min = Math.floor(totalSec / 60)
  const sec = totalSec % 60
  return min > 0 ? `${min}分${sec}秒` : `${sec}秒`
})
</script>
