import { type ClassValue, clsx } from 'clsx'
import { twMerge } from 'tailwind-merge'

/**
 * クラス名を結合するユーティリティ関数
 * clsxとtailwind-mergeを組み合わせて、条件付きクラス名の結合と重複排除を行う
 * 
 * @param inputs - ClassValue配列（文字列、オブジェクト、配列など）
 * @returns 結合・重複排除されたクラス名文字列
 * 
 * @example
 * cn('px-2 py-1', 'bg-red-500', { 'text-white': true }) 
 * // => 'px-2 py-1 bg-red-500 text-white'
 */
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}