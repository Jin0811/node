// ============= Test Cases =============
import type { Equal, Expect } from "./test-utils";

type cases = [
  Expect<Equal<FindEles<[1, 2, 2, 3, 3, 4, 5, 6, 6, 6]>, [1, 4, 5]>>,
  Expect<Equal<FindEles<[2, 2, 3, 3, 6, 6, 6]>, []>>,
  Expect<Equal<FindEles<[1, 2, 3]>, [1, 2, 3]>>,
  Expect<Equal<FindEles<[1, 2, number]>, [1, 2, number]>>,
  Expect<Equal<FindEles<[1, 2, number, number]>, [1, 2]>>,
];

// ============= Your Code Here =============

// 检查元素 E 是否在数组 T 中（使用精确相等）
type Contains<T extends any[], E> = T extends [infer First, ...infer Rest]
  ? Equal<First, E> extends true
    ? true
    : Contains<Rest, E>
  : false;

type FindEles<T extends any[], ArrayRes extends any[] = [], Temp extends any[] = []> = T extends [
  infer F,
  ...infer Rest,
]
  ? Contains<[...Temp, ...Rest], F> extends true
    ? FindEles<Rest, ArrayRes, [...Temp, F]>
    : FindEles<Rest, [...ArrayRes, F], [...Temp, F]>
  : ArrayRes;
