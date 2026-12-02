<script setup lang="ts">
import { ref } from 'vue'
import KanbanBoard from './components/KanbanBoard.vue'
import TaskList from './components/TaskList.vue'
import TaskModal from './components/TaskModal.vue'
import ThemeToggle from './components/ThemeToggle.vue'
import type { Task, TaskStatus } from './types/task'
import { addTask, deleteTask, taskStore, updateTask } from './stores/taskStore'

const isTaskModalOpen = ref(false)
const isMobileMenuOpen = ref(false)
const activeView = ref<'list' | 'kanban'>('list')

const toggleTask = (task: Task) => {
  updateTask({
    ...task,
    status: task.status === 'done' ? 'todo' : 'done',
  })
}

const removeTask = (task: Task) => {
  deleteTask(task.id)
}

const moveTask = (task: Task, status: TaskStatus) => {
  updateTask({ ...task, status })
}

const selectView = (view: 'list' | 'kanban') => {
  activeView.value = view
  isMobileMenuOpen.value = false
}
</script>

<template>
  <div class="min-h-screen bg-slate-50 text-slate-900 dark:bg-slate-950 dark:text-slate-100">
    <header class="border-b border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900">
      <div class="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 sm:px-8">
        <a href="#" class="flex items-center gap-3 text-slate-900 no-underline dark:text-slate-100">
          <span class="flex size-9 items-center justify-center rounded-xl bg-indigo-600 text-white shadow-sm shadow-indigo-200">
            <svg viewBox="0 0 24 24" fill="none" class="size-5" aria-hidden="true">
              <path d="m5 12.5 4.2 4.2L19 7" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" />
            </svg>
          </span>
          <span class="text-base font-semibold tracking-tight">Vibe Coding Runoob</span>
        </a>
        <div class="flex items-center gap-3">
          <ThemeToggle />
          <div class="hidden items-center gap-3 sm:flex">
            <span class="text-sm text-slate-500 dark:text-slate-400">个人工作区</span>
            <div class="flex size-9 items-center justify-center rounded-full bg-indigo-50 text-sm font-semibold text-indigo-700 dark:bg-indigo-950 dark:text-indigo-300" aria-label="用户头像">
              V
            </div>
          </div>
          <button
            type="button"
            class="flex size-11 items-center justify-center rounded-lg text-slate-600 transition-colors hover:bg-slate-100 hover:text-slate-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600 dark:text-slate-300 dark:hover:bg-slate-800 dark:hover:text-slate-100 sm:hidden"
            :aria-label="isMobileMenuOpen ? '关闭导航菜单' : '打开导航菜单'"
            :aria-expanded="isMobileMenuOpen"
            @click="isMobileMenuOpen = !isMobileMenuOpen"
          >
            <svg v-if="!isMobileMenuOpen" viewBox="0 0 24 24" fill="none" class="size-5" aria-hidden="true">
              <path d="M4 6h16M4 12h16M4 18h16" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" />
            </svg>
            <svg v-else viewBox="0 0 24 24" fill="none" class="size-5" aria-hidden="true">
              <path d="m6 6 12 12M18 6 6 18" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" />
            </svg>
          </button>
        </div>
      </div>
      <nav
        v-if="isMobileMenuOpen"
        class="grid gap-2 border-t border-slate-100 px-5 py-3 dark:border-slate-800 sm:hidden"
        aria-label="移动导航"
      >
        <button
          type="button"
          class="min-h-11 rounded-lg px-3 text-left text-sm font-medium text-slate-700 hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-slate-800"
          @click="selectView('list')"
        >
          列表视图
        </button>
        <button
          type="button"
          class="min-h-11 rounded-lg px-3 text-left text-sm font-medium text-slate-700 hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-slate-800"
          @click="selectView('kanban')"
        >
          看板视图
        </button>
        <button
          type="button"
          class="min-h-11 rounded-lg px-3 text-left text-sm font-medium text-indigo-700 hover:bg-indigo-50 dark:text-indigo-300 dark:hover:bg-indigo-950"
          @click="isTaskModalOpen = true; isMobileMenuOpen = false"
        >
          新建任务
        </button>
      </nav>
    </header>

    <main class="mx-auto max-w-6xl px-5 py-10 sm:px-8 sm:py-14">
      <section class="mb-9 flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
        <div>
          <p class="mb-2 text-sm font-medium text-indigo-600">工作概览</p>
          <h1 class="text-3xl font-bold tracking-tight text-slate-900 dark:text-slate-100 sm:text-4xl">我的任务</h1>
          <p class="mt-2 text-sm text-slate-500 dark:text-slate-400">把想法一步步变成进展。</p>
        </div>
        <div class="flex flex-wrap items-center gap-3 self-start sm:self-auto">
          <button
            type="button"
            class="inline-flex min-h-11 items-center gap-2 rounded-lg bg-indigo-600 px-4 py-2.5 text-sm font-medium text-white shadow-sm transition-colors hover:bg-indigo-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600"
            @click="isTaskModalOpen = true"
          >
            <svg viewBox="0 0 20 20" fill="none" class="size-4" aria-hidden="true">
              <path d="M10 4.167v11.666M4.167 10h11.666" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" />
            </svg>
            新建任务
          </button>
          <div class="flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm text-slate-600 shadow-sm dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300">
            <svg viewBox="0 0 20 20" fill="none" class="size-4 text-slate-400 dark:text-slate-500" aria-hidden="true">
              <path d="M6.25 2.5v2.083M13.75 2.5v2.083M3.333 7.5h13.334M5 4.167h10c.92 0 1.667.746 1.667 1.666v9.584c0 .92-.746 1.666-1.667 1.666H5c-.92 0-1.667-.746-1.667-1.666V5.833c0-.92.746-1.666 1.667-1.666Z" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" />
            </svg>
            <span>{{ taskStore.tasks.length }} 项任务</span>
          </div>
        </div>
      </section>

      <section aria-label="任务列表" class="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm dark:border-slate-800 dark:bg-slate-900">
        <div class="flex flex-col gap-3 border-b border-slate-100 px-5 py-4 dark:border-slate-800 sm:flex-row sm:items-center sm:justify-between sm:px-6">
          <div>
            <h2 class="text-base font-semibold text-slate-900 dark:text-slate-100">
              {{ activeView === 'list' ? '所有任务' : '任务看板' }}
            </h2>
            <p class="mt-1 text-sm text-slate-500 dark:text-slate-400">
              {{ activeView === 'list' ? '这里是你近期的待办事项。' : '拖动任务卡片即可更新任务状态。' }}
            </p>
          </div>
          <div class="flex flex-wrap items-center gap-3">
            <div class="inline-flex rounded-lg bg-slate-100 p-1 dark:bg-slate-800" role="tablist" aria-label="任务视图">
              <button
                type="button"
                role="tab"
                :aria-selected="activeView === 'list'"
                class="min-h-11 rounded-md px-3 py-1.5 text-sm font-medium transition-colors"
                :class="activeView === 'list' ? 'bg-white text-indigo-700 shadow-sm dark:bg-slate-700 dark:text-indigo-300' : 'text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-slate-100'"
                @click="selectView('list')"
              >
                列表
              </button>
              <button
                type="button"
                role="tab"
                :aria-selected="activeView === 'kanban'"
                class="min-h-11 rounded-md px-3 py-1.5 text-sm font-medium transition-colors"
                :class="activeView === 'kanban' ? 'bg-white text-indigo-700 shadow-sm dark:bg-slate-700 dark:text-indigo-300' : 'text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-slate-100'"
                @click="selectView('kanban')"
              >
                看板
              </button>
            </div>
            <span class="w-fit rounded-full bg-indigo-50 px-3 py-1 text-xs font-medium text-indigo-700 dark:bg-indigo-950 dark:text-indigo-300">示例数据</span>
          </div>
        </div>

        <TaskList
          v-if="activeView === 'list'"
          :tasks="taskStore.tasks"
          @toggle="toggleTask"
          @delete="removeTask"
        />
        <KanbanBoard
          v-else
          :tasks="taskStore.tasks"
          @toggle="toggleTask"
          @delete="removeTask"
          @move="moveTask"
        />
      </section>

      <p class="mt-5 text-center text-xs text-slate-400 dark:text-slate-500">任务数据仅用于界面展示，后续可接入真实功能。</p>
    </main>
    <TaskModal v-model="isTaskModalOpen" @create="addTask" />
  </div>
</template>
