<script setup lang="ts">
import { onUnmounted, reactive, ref, watch } from 'vue'
import type { Task, TaskPriority } from '../types/task'

const props = defineProps<{
  modelValue: boolean
}>()

const emit = defineEmits<{
  'update:modelValue': [isOpen: boolean]
  create: [task: Task]
}>()

const form = reactive<{
  title: string
  description: string
  priority: TaskPriority
}>({
  title: '',
  description: '',
  priority: 'medium',
})

const titleError = ref('')

const close = () => emit('update:modelValue', false)

const handleKeydown = (event: KeyboardEvent) => {
  if (props.modelValue && event.key === 'Escape') {
    close()
  }
}

watch(
  () => props.modelValue,
  (isOpen) => {
    titleError.value = ''
    if (isOpen) {
      window.addEventListener('keydown', handleKeydown)
    } else {
      window.removeEventListener('keydown', handleKeydown)
    }
  },
)

onUnmounted(() => {
  window.removeEventListener('keydown', handleKeydown)
})

const createTask = () => {
  const title = form.title.trim()
  if (!title) {
    titleError.value = '标题不能为空'
    return
  }

  emit('create', {
    id: crypto.randomUUID(),
    title,
    description: form.description.trim(),
    status: 'todo',
    priority: form.priority,
    dueDate: '',
    createdAt: new Date().toISOString(),
  })

  form.title = ''
  form.description = ''
  form.priority = 'medium'
  close()
}
</script>

<template>
  <Teleport to="body">
    <div
      class="fixed inset-0 z-50 flex items-end justify-center bg-transparent p-0 transition-colors sm:items-center sm:p-4"
      :class="modelValue ? 'bg-slate-950/45' : 'pointer-events-none'"
      @click.self="close"
    >
      <Transition
        enter-active-class="transition-transform duration-300 ease-out"
        enter-from-class="translate-y-full sm:translate-y-0 sm:scale-95"
        enter-to-class="translate-y-0 sm:scale-100"
        leave-active-class="transition-transform duration-200 ease-in"
        leave-from-class="translate-y-0 sm:scale-100"
        leave-to-class="translate-y-full sm:translate-y-0 sm:scale-95"
      >
        <section
          v-if="modelValue"
          role="dialog"
          aria-modal="true"
          aria-labelledby="task-modal-title"
          class="max-h-[90dvh] w-full max-w-lg overflow-y-auto rounded-t-2xl bg-white p-6 shadow-2xl shadow-slate-950/20 dark:bg-slate-900 sm:rounded-2xl sm:p-7"
        >
        <div class="mb-6 flex items-start justify-between gap-4">
          <div>
            <h2 id="task-modal-title" class="text-xl font-semibold tracking-tight text-slate-900 dark:text-slate-100">新建任务</h2>
            <p class="mt-1 text-sm text-slate-500 dark:text-slate-400">填写任务信息，稍后也可以继续编辑。</p>
          </div>
          <button
            type="button"
            class="-mr-3 -mt-3 flex size-11 items-center justify-center rounded-lg text-2xl leading-none text-slate-400 transition-colors hover:bg-slate-100 hover:text-slate-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600 dark:text-slate-500 dark:hover:bg-slate-800 dark:hover:text-slate-200"
            aria-label="关闭弹窗"
            @click="close"
          >
            <span aria-hidden="true">&times;</span>
          </button>
        </div>

        <form class="space-y-5" novalidate @submit.prevent="createTask">
          <div>
            <label for="task-title" class="mb-1.5 block text-sm font-medium text-slate-700 dark:text-slate-300">标题 <span class="text-red-500">*</span></label>
            <input
              id="task-title"
              v-model="form.title"
              type="text"
              autofocus
              placeholder="输入任务标题"
              :aria-invalid="Boolean(titleError)"
              :aria-describedby="titleError ? 'task-title-error' : undefined"
              class="min-h-11 w-full rounded-lg border px-3.5 py-2.5 text-base text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-indigo-500 focus:ring-4 focus:ring-indigo-100 dark:bg-slate-800 dark:text-slate-100 dark:placeholder:text-slate-500 dark:focus:border-indigo-400 dark:focus:ring-indigo-950"
              :class="titleError ? 'border-red-400 dark:border-red-500' : 'border-slate-300 dark:border-slate-700'"
              @input="titleError = ''"
            />
            <p v-if="titleError" id="task-title-error" class="mt-1.5 text-sm text-red-600 dark:text-red-400" role="alert">
              {{ titleError }}
            </p>
          </div>

          <div>
            <label for="task-description" class="mb-1.5 block text-sm font-medium text-slate-700 dark:text-slate-300">描述 <span class="font-normal text-slate-400 dark:text-slate-500">（选填）</span></label>
            <textarea
              id="task-description"
              v-model="form.description"
              rows="3"
              placeholder="补充任务细节"
              class="w-full resize-y rounded-lg border border-slate-300 px-3.5 py-2.5 text-base text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-indigo-500 focus:ring-4 focus:ring-indigo-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100 dark:placeholder:text-slate-500 dark:focus:border-indigo-400 dark:focus:ring-indigo-950"
            ></textarea>
          </div>

          <div>
            <label for="task-priority" class="mb-1.5 block text-sm font-medium text-slate-700 dark:text-slate-300">优先级</label>
            <select
              id="task-priority"
              v-model="form.priority"
              class="min-h-11 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-base text-slate-900 outline-none transition focus:border-indigo-500 focus:ring-4 focus:ring-indigo-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100 dark:focus:border-indigo-400 dark:focus:ring-indigo-950"
            >
              <option value="low">低优先级</option>
              <option value="medium">中优先级</option>
              <option value="high">高优先级</option>
            </select>
          </div>

          <div class="flex justify-end gap-3 pt-2">
            <button
              type="button"
              class="min-h-11 rounded-lg border border-slate-300 px-4 py-2.5 text-sm font-medium text-slate-700 transition-colors hover:bg-slate-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
              @click="close"
            >
              取消
            </button>
            <button
              type="submit"
              class="min-h-11 rounded-lg bg-indigo-600 px-4 py-2.5 text-sm font-medium text-white shadow-sm transition-colors hover:bg-indigo-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600"
            >
              创建任务
            </button>
          </div>
        </form>
        </section>
      </Transition>
    </div>
  </Teleport>
</template>
