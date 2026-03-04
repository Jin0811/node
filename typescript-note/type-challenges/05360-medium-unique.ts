// ============= Test Cases =============
import type { Equal, Expect } from "./test-utils";

type cases = [
  Expect<Equal<Unique<[1, 1, 2, 2, 3, 3]>, [1, 2, 3]>>,
  Expect<Equal<Unique<[1, 2, 3, 4, 4, 5, 6, 7]>, [1, 2, 3, 4, 5, 6, 7]>>,
  Expect<Equal<Unique<[1, "a", 2, "b", 2, "a"]>, [1, "a", 2, "b"]>>,
  Expect<Equal<Unique<[string, number, 1, "a", 1, string, 2, "b", 2, number]>, [string, number, 1, "a", 2, "b"]>>,
  Expect<Equal<Unique<[unknown, unknown, any, any, never, never]>, [unknown, any, never]>>,
  Expect<Equal<Unique<[]>, []>>,
];

// ============= Your Code Here =============
type EqArray<T extends unknown[], S> = Equal<T[0], S> extends true ? true : T extends [unknown, ...infer Rest] ? EqArray<Rest, S> : false;

type Unique<T extends unknown[], Result extends unknown[] = []> = T extends [infer First, ...infer Next]
  ? EqArray<Result, First> extends true
    ? Unique<Next, Result>
    : Unique<Next, [...Result, First]>
  : Result;
