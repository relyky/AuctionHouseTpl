/**
 * 工具函式庫
 */

/**
 * 延遲指定毫秒
 */
export function delayPromise(ms: number): Promise<void> {
  return new Promise(resolve => setTimeout(resolve, ms));
}

/**
 * type === string 且有值
 */
export function hasText(value: unknown): value is string {
  return typeof value === 'string' && value.trim().length > 0;
}
