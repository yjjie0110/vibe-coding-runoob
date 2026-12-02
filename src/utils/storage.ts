import type { Task } from '../types/task'

const STORAGE_KEY = 'vibe-coding-runoob-tasks'

const isTask = (value: unknown): value is Task => {
  if (typeof value !== 'object' || value === null) {
    return false
  }

  return (
    'id' in value &&
    typeof value.id === 'string' &&
    'title' in value &&
    typeof value.title === 'string' &&
    'description' in value &&
    typeof value.description === 'string' &&
    'status' in value &&
    (value.status === 'todo' || value.status === 'in-progress' || value.status === 'done') &&
    'priority' in value &&
    (value.priority === 'low' || value.priority === 'medium' || value.priority === 'high') &&
    'dueDate' in value &&
    typeof value.dueDate === 'string' &&
    'createdAt' in value &&
    typeof value.createdAt === 'string'
  )
}

export const saveTasks = (tasks: Task[]): void => {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks))
}

export const loadTasks = (): Task[] => {
  try {
    const storedTasks = localStorage.getItem(STORAGE_KEY)
    if (storedTasks === null) {
      return []
    }

    const parsed: unknown = JSON.parse(storedTasks)
    return Array.isArray(parsed) ? parsed.filter(isTask) : []
  } catch {
    return []
  }
}

export const hasStoredTasks = (): boolean => {
  try {
    return localStorage.getItem(STORAGE_KEY) !== null
  } catch {
    return false
  }
}
