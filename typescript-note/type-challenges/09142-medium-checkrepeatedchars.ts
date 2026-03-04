// ============= Test Cases =============
import type { Equal, Expect } from "./test-utils";

type cases = [
  Expect<Equal<CheckRepeatedChars<"abc">, false>>,
  Expect<Equal<CheckRepeatedChars<"abb">, true>>,
  Expect<Equal<CheckRepeatedChars<"cbc">, true>>,
  Expect<Equal<CheckRepeatedChars<"">, false>>,
];

// ============= Your Code Here =============

// 字符串数组
type SplitString<S extends string> = S extends `${infer D}${infer Rest}` ? [D, ...SplitString<Rest>] : [];

// 检查元素 E 是否在数组 T 中（使用精确相等）
type Contains<T extends any[], E> = T extends [infer First, ...infer Rest]
  ? Equal<First, E> extends true
    ? true
    : Contains<Rest, E>
  : false;

type CheckRepeatedChars<T extends string> = T extends `${infer F}${infer R}`
  ? Contains<SplitString<R>, F> extends true
    ? true
    : CheckRepeatedChars<R>
  : false;

// 更简洁的实现
type CheckRepeatedChars2<T extends string> = T extends `${infer F}${infer E}`
  ? E extends `${string}${F}${string}`
    ? true
    : CheckRepeatedChars<E>
  : false;
