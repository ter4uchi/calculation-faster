<template>
  <div class="flex flex-col items-center justify-center min-h-screen gap-10 p-6">
    <h1 class="text-4xl font-bold">シンプル けいさん ドリル</h1>

    <div class="flex gap-4">
      <button v-for="d in difficulties" :key="d.value" class="px-4 py-2 rounded-lg border-2 text-lg" :class="selectedDifficulty === d.value
        ? 'border-blue-500 bg-blue-500 text-white'
        : 'border-gray-300 text-gray-700 hover:border-blue-300'" @click="selectedDifficulty = d.value">
        {{ d.label }}
      </button>
    </div>

    <div class="grid grid-cols-2 gap-6 w-full max-w-md">
      <NuxtLink v-for="op in operations" :key="op.path" :to="`${op.path}?difficulty=${selectedDifficulty}`"
        class="flex flex-col items-center justify-center gap-2 p-8 rounded-xl border-2 border-gray-200 hover:border-blue-400 hover:shadow-lg transition">
        <span class="text-5xl">{{ op.icon }}</span>
        <span class="text-xl font-bold">{{ op.label }}</span>
      </NuxtLink>
    </div>
  </div>
</template>

<script setup lang="ts">
const selectedDifficulty = ref('normal')

const difficulties = [
  { value: 'easy', label: 'かんたん' },
  { value: 'normal', label: 'ふつう' },
  { value: 'hard', label: 'むずかしい' },
]

const operations = [
  { path: '/addition', label: '足し算', icon: '＋' },
  { path: '/subtraction', label: '引き算', icon: '－' },
  { path: '/multiplication', label: '掛け算', icon: '×' },
  { path: '/division', label: '割り算', icon: '÷' },
]
</script>
