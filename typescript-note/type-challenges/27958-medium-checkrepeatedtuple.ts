// ============= Test Cases =============
import type { Equal, Expect } from "./test-utils";

type cases = [
  Expect<Equal<CheckRepeatedTuple<[number, number, string, boolean]>, true>>,
  Expect<Equal<CheckRepeatedTuple<[number, string]>, false>>,
  Expect<Equal<CheckRepeatedTuple<[1, 2, 3]>, false>>,
  Expect<Equal<CheckRepeatedTuple<[1, 2, 1]>, true>>,
  Expect<Equal<CheckRepeatedTuple<[]>, false>>,
  Expect<Equal<CheckRepeatedTuple<string[]>, false>>,
  Expect<Equal<CheckRepeatedTuple<[number, 1, string, "1", boolean, true, false, unknown, any]>, false>>,
  Expect<Equal<CheckRepeatedTuple<[never, any, never]>, true>>,
];

// ============= Your Code Here =============
type StrictEquals<X, Y> = (<T>() => T extends X ? 1 : 2) extends <T>() => T extends Y ? 1 : 2 ? true : false;

type Includes<T extends unknown[], U> = T extends [infer F, ...infer Rest]
  ? StrictEquals<F, U> extends true
    ? true
    : Includes<Rest, U>
  : false;

type CheckRepeatedTuple<T extends unknown[]> = T extends [infer F, ...infer Rest]
  ? Includes<Rest, F> extends true
    ? true
    : CheckRepeatedTuple<Rest>
  : false;
