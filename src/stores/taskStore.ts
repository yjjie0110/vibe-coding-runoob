import { reactive, watch } from 'vue'
import type { Task } from '../types/task'
import { hasStoredTasks, loadTasks, saveTasks } from '../utils/storage'

const createSampleTasks = (): Task[] => [
  {
    id: 'sample-task-1',
    title: '梳理本周任务计划',
    description: '确认本周的重点事项，拆分任务并安排优先级。',
    status: 'in-progress',
    priority: 'high',
    dueDate: '2026-12-04',
    createdAt: '2026-12-02T09:00:00',
  },
  {
    id: 'sample-task-2',
    title: '整理项目界面草稿',
    description: '收集界面灵感并整理成可供后续实现的参考。',
    status: 'todo',
    priority: 'medium',
    dueDate: '2026-12-05',
    createdAt: '2026-12-01T14:30:00',
  },
  {
    id: 'sample-task-3',
    title: '记录需要跟进的想法',
    description: '把暂时未安排的想法记录下来，之后再确认优先级。',
    status: 'todo',
    priority: 'low',
    dueDate: '',
    createdAt: '2026-11-30T10:00:00',
  },
]

const storedTasks = loadTasks()

export const taskStore = reactive({
  tasks: hasStoredTasks() ? storedTasks : createSampleTasks(),
})

export const addTask = (task: Task): void => {
  taskStore.tasks.unshift(task)
}

export const updateTask = (task: Task): void => {
  const taskIndex = taskStore.tasks.findIndex((item) => item.id === task.id)
  if (taskIndex !== -1) {
    taskStore.tasks[taskIndex] = task
  }
}

export const deleteTask = (taskId: string): void => {
  const taskIndex = taskStore.tasks.findIndex((task) => task.id === taskId)
  if (taskIndex !== -1) {
    taskStore.tasks.splice(taskIndex, 1)
  }
}

watch(
  () => taskStore.tasks,
  (tasks) => saveTasks(tasks),
  { deep: true, immediate: true },
)
