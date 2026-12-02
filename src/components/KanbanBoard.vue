<script setup lang="ts">
import { computed } from 'vue'
import TaskCard from './TaskCard.vue'
import type { Task, TaskStatus } from '../types/task'

const props = defineProps<{
  tasks: Task[]
}>()

const emit = defineEmits<{
  toggle: [task: Task]
  delete: [task: Task]
  move: [task: Task, status: TaskStatus]
}>()

const columns: { status: TaskStatus; label: string; indicator: string }[] = [
  { status: 'todo', label: '待办', indicator: 'bg-slate-400' },
  { status: 'in-progress', label: '进行中', indicator: 'bg-indigo-500' },
  { status: 'done', label: '已完成', indicator: 'bg-emerald-500' },
]

const tasksByStatus = computed<Record<TaskStatus, Task[]>>(() => {
  const groupedTasks: Record<TaskStatus, Task[]> = {
    todo: [],
    'in-progress': [],
    done: [],
  }

  props.tasks.forEach((task) => groupedTasks[task.status].push(task))

  Object.values(groupedTasks).forEach((tasks) => {
    tasks.sort((a, b) => Date.parse(b.createdAt) - Date.parse(a.createdAt))
  })

  return groupedTasks
})

const startDrag = (event: DragEvent, task: Task) => {
  if (!event.dataTransfer) {
    return
  }

  event.dataTransfer.setData('text/plain', task.id)
  event.dataTransfer.effectAllowed = 'move'
}

const allowDrop = (event: DragEvent) => {
  event.preventDefault()
  if (event.dataTransfer) {
    event.dataTransfer.dropEffect = 'move'
  }
}

const dropTask = (event: DragEvent, status: TaskStatus) => {
  event.preventDefault()

  const taskId = event.dataTransfer?.getData('text/plain')
  const task = props.tasks.find((item) => item.id === taskId)
  if (task && task.status !== status) {
    emit('move', task, status)
  }
}
</script>

<template>
  <div class="grid grid-cols-1 gap-4 p-4 md:grid-cols-3 sm:p-5">
    <section
      v-for="column in columns"
      :key="column.status"
      class="rounded-xl bg-slate-50 p-3 dark:bg-slate-800"
      :aria-label="`${column.label}任务`"
      @dragover="allowDrop"
      @drop="dropTask($event, column.status)"
    >
      <header class="mb-3 flex items-center justify-between px-1 py-1">
        <h3 class="flex items-center gap-2 text-sm font-semibold text-slate-700 dark:text-slate-200">
          <span class="size-2 rounded-full" :class="column.indicator"></span>
          {{ column.label }}
        </h3>
        <span class="rounded-full bg-white px-2 py-0.5 text-xs font-medium text-slate-500 dark:bg-slate-700 dark:text-slate-300">
          {{ tasksByStatus[column.status].length }}
        </span>
      </header>

      <ul class="grid min-h-36 content-start gap-3">
        <TaskCard
          v-for="task in tasksByStatus[column.status]"
          :key="task.id"
          :task="task"
          draggable="true"
          class="cursor-grab active:cursor-grabbing"
          @dragstart="startDrag($event, task)"
          @toggle="emit('toggle', $event)"
          @delete="emit('delete', $event)"
        />
        <li
          v-if="tasksByStatus[column.status].length === 0"
          class="rounded-lg border border-dashed border-slate-300 px-3 py-8 text-center text-xs text-slate-400 dark:border-slate-600 dark:text-slate-500"
        >
          拖动任务到此处
        </li>
      </ul>
    </section>
  </div>
</template>
