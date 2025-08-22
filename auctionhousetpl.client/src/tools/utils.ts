/**
 * 工具函式庫
 */

/**
 * 延遲指定毫秒
 */
export function delayPromise(ms: number): Promise<void> {
  return new Promise(resolve => setTimeout(resolve, ms));
}
