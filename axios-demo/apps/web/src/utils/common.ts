/**
 * @description 将Promise转换为同步方法
 * @param {Promise<T>} p 需要转换的Promise对象
 * @returns { [Error | null, T | null] }
 */
export async function sync<T>(p: Promise<T>) {
  return p.then((res) => [null, res]).catch((err) => [err, null]);
}
