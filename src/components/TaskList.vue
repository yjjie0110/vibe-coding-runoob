<script setup lang="ts">
import { computed, ref } from 'vue'
import TaskCard from './TaskCard.vue'
import type { Task, TaskStatus } from '../types/task'

const props = defineProps<{
  tasks: Task[]
}>()

const emit = defineEmits<{
  toggle: [task: Task]
  delete: [task: Task]
}>()

type TaskFilter = 'all' | TaskStatus

const filters: { label: string; value: TaskFilter }[] = [
  { label: '全部', value: 'all' },
  { label: '待办', value: 'todo' },
  { label: '进行中', value: 'in-progress' },
  { label: '完成', value: 'done' },
]

const activeFilter = ref<TaskFilter>('all')

const visibleTasks = computed(() =>
  props.tasks
    .filter((task) => activeFilter.value === 'all' || task.status === activeFilter.value)
    .slice()
    .sort((a, b) => Date.parse(b.createdAt) - Date.parse(a.createdAt)),
)
</script>

<template>
  <div>
    <div class="flex flex-wrap gap-2 border-b border-slate-100 px-5 py-4 dark:border-slate-800 sm:px-6" aria-label="任务状态筛选">
      <button
        v-for="filter in filters"
        :key="filter.value"
        type="button"
        class="min-h-11 rounded-lg px-3 py-1.5 text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600"
        :class="activeFilter === filter.value
          ? 'bg-indigo-600 text-white'
          : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900 dark:text-slate-300 dark:hover:bg-slate-800 dark:hover:text-slate-100'"
        :aria-pressed="activeFilter === filter.value"
        @click="activeFilter = filter.value"
      >
        {{ filter.label }}
      </button>
    </div>

    <ul v-if="visibleTasks.length" class="grid gap-3 p-4 sm:p-5">
      <TaskCard
        v-for="task in visibleTasks"
        :key="task.id"
        :task="task"
        @toggle="emit('toggle', $event)"
        @delete="emit('delete', $event)"
      />
    </ul>

    <p v-else class="px-5 py-12 text-center text-sm text-slate-500 dark:text-slate-400 sm:px-6">
      还没有任务，点击下方按钮创建第一个吧
    </p>
  </div>
</template>
