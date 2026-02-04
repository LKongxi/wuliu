import { type ClassValue, clsx } from 'clsx'
import { twMerge } from 'tailwind-merge'

/**
 * 合并Tailwind CSS类名的工具函数
 * 使用clsx和tailwind-merge确保类名合并时不会冲突
 */
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}