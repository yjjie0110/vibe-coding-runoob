<script setup lang="ts">
import { ref } from 'vue'

type Theme = 'light' | 'dark'

const STORAGE_KEY = 'vibe-coding-runoob-theme'
const storedTheme = localStorage.getItem(STORAGE_KEY)
const initialTheme: Theme =
  storedTheme === 'light' || storedTheme === 'dark'
    ? storedTheme
    : window.matchMedia('(prefers-color-scheme: dark)').matches
      ? 'dark'
      : 'light'

const isDark = ref(initialTheme === 'dark')

const applyTheme = (theme: Theme) => {
  document.documentElement.classList.toggle('dark', theme === 'dark')
}

applyTheme(initialTheme)

const toggleTheme = () => {
  const nextTheme: Theme = isDark.value ? 'light' : 'dark'
  isDark.value = nextTheme === 'dark'
  applyTheme(nextTheme)
  localStorage.setItem(STORAGE_KEY, nextTheme)
}
</script>

<template>
  <button
    type="button"
    class="flex size-11 items-center justify-center rounded-lg text-slate-500 transition-colors hover:bg-slate-100 hover:text-slate-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600 dark:text-slate-300 dark:hover:bg-slate-800 dark:hover:text-slate-100"
    :aria-label="isDark ? '切换到亮色模式' : '切换到深色模式'"
    :aria-pressed="isDark"
    :title="isDark ? '切换到亮色模式' : '切换到深色模式'"
    @click="toggleTheme"
  >
    <svg v-if="isDark" viewBox="0 0 20 20" fill="none" class="size-5" aria-hidden="true">
      <circle cx="10" cy="10" r="3.25" stroke="currentColor" stroke-width="1.5" />
      <path d="M10 2.5v1.25m0 12.5v1.25m7.5-7.5h-1.25m-12.5 0H2.5m12.803-5.303-.884.884m-8.838 8.838-.884.884m11.606 0-.884-.884m-8.838-8.838-.884-.884" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" />
    </svg>
    <svg v-else viewBox="0 0 20 20" fill="none" class="size-5" aria-hidden="true">
      <path d="M16.25 12.7A7.1 7.1 0 0 1 7.3 3.75a7.5 7.5 0 1 0 8.95 8.95Z" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" />
    </svg>
  </button>
</template>
