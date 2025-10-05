export interface SnackbarOptions {
  show?: boolean
  undo?: boolean | (() => void)
  message?: string
  color?: string
  timeout?: number
  location?: string
  type?: 'success' | 'error' | 'info' | 'warning'
  icon?: string
  actionText?: string
  description?: string
}
