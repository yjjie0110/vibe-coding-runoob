<script setup lang="ts">
import type { Task } from '../types/task'

defineProps<{
  task: Task
}>()

const emit = defineEmits<{
  toggle: [task: Task]
  delete: [task: Task]
}>()

const priorityLabels: Record<Task['priority'], string> = {
  high: '高优先级',
  medium: '中优先级',
  low: '低优先级',
}

const priorityStyles: Record<Task['priority'], { border: string; text: string }> = {
  high: { border: 'border-l-red-500', text: 'text-red-700 dark:text-red-300' },
  medium: { border: 'border-l-yellow-400', text: 'text-yellow-700 dark:text-yellow-300' },
  low: { border: 'border-l-green-500', text: 'text-green-700 dark:text-green-300' },
}

const formatDate = (date: string) => {
  const [year, month, day] = date.split('-')
  return `${year}/${month}/${day}`
}
</script>

<template>
  <li
    class="flex gap-4 rounded-xl border border-slate-200 border-l-4 bg-white p-4 shadow-sm transition-transform duration-200 hover:scale-[1.02] dark:border-slate-700 dark:bg-slate-800 sm:p-5"
    :class="priorityStyles[task.priority].border"
  >
    <button
      type="button"
      role="checkbox"
      class="-ml-2 -mt-2 flex size-11 shrink-0 items-center justify-center rounded-full transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600"
      :aria-checked="task.status === 'done'"
      :aria-label="task.status === 'done' ? '标记为未完成' : '标记为已完成'"
      @click="emit('toggle', task)"
    >
      <span
        class="flex size-5 items-center justify-center rounded-full border transition-colors"
        :class="task.status === 'done' ? 'border-indigo-600 bg-indigo-600 text-white' : 'border-slate-300 bg-white text-transparent hover:border-indigo-400 dark:border-slate-500 dark:bg-slate-700'"
      >
        <svg viewBox="0 0 16 16" fill="none" class="size-3" aria-hidden="true">
          <path d="m3.5 8 3 3 6-6" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" />
        </svg>
      </span>
    </button>

    <div class="min-w-0 flex-1">
      <div class="flex items-start justify-between gap-3">
        <h3
          class="font-medium text-slate-900 dark:text-slate-100"
          :class="{ 'text-slate-400 line-through dark:text-slate-500': task.status === 'done' }"
        >
          {{ task.title }}
        </h3>
        <button
          type="button"
          class="-mr-3 -mt-3 flex size-11 shrink-0 items-center justify-center rounded-lg text-xl leading-none text-slate-400 transition-colors hover:bg-red-50 hover:text-red-600 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600 dark:text-slate-500 dark:hover:bg-red-950 dark:hover:text-red-300"
          :aria-label="`删除任务：${task.title}`"
          @click="emit('delete', task)"
        >
          <span aria-hidden="true">&times;</span>
        </button>
      </div>

      <p class="mt-1 text-sm leading-6 text-slate-500 dark:text-slate-400">{{ task.description }}</p>

      <div class="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs">
        <span
          class="rounded-full bg-slate-50 px-2.5 py-1 font-medium dark:bg-slate-700"
          :class="priorityStyles[task.priority].text"
        >
          {{ priorityLabels[task.priority] }}
        </span>
        <span class="text-slate-500 dark:text-slate-400">
          {{ task.dueDate ? `截止 ${formatDate(task.dueDate)}` : '未设置截止日期' }}
        </span>
      </div>
    </div>
  </li>
</template>
