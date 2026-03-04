// ============= Test Cases =============
import type { Alike, Expect, MergeType } from "./test-utils";

type cases = [
  Expect<Alike<MyReadonly2<Todo1>, Readonly<Todo1>>>,
  Expect<Alike<MyReadonly2<Todo1, "title" | "description">, Expected>>,
  Expect<Alike<MyReadonly2<Todo2, "title" | "description">, Expected>>,
  Expect<Alike<MyReadonly2<Todo2, "description">, Expected>>,
];

// @ts-expect-error
type error = MyReadonly2<Todo1, "title" | "invalid">;

interface Todo1 {
  title: string;
  description?: string;
  completed: boolean;
}

interface Todo2 {
  readonly title: string;
  description?: string;
  completed: boolean;
}

interface Expected {
  readonly title: string;
  readonly description?: string;
  completed: boolean;
}

// ============= Your Code Here =============

/**
 * 先封装一个合并类型的工具函数MergeType，因为题目最终要求的是一个对象类型，而不是一个联合类型
 *
 * 交叉类型1：对于满足U的K，设置为never，也就是只处理不满足U的属性
 * { [K in keyof T as K extends U ? never : K]: T[K] }
 *
 * 交叉类型2：对于不满足U的K，设置为never，也就是只处理满足U的属性，为每一个属性添加readonly修饰符
 * { readonly [K in keyof T as K extends U ? K : never]: T[K] }
 */

type MyReadonly2<T, U extends keyof T = any> = MergeType<
  { [K in keyof T as K extends U ? never : K]: T[K] } & { readonly [K in keyof T as K extends U ? K : never]: T[K] }
>;
