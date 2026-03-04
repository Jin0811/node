// ============= Test Cases =============
import type { Equal, Expect, MergeType } from "./test-utils";

type cases = [
  Expect<Equal<MergeAll<[]>, {}>>,
  Expect<Equal<MergeAll<[{ a: 1 }]>, { a: 1 }>>,
  Expect<Equal<MergeAll<[{ a: string }, { a: string }]>, { a: string }>>,
  Expect<Equal<MergeAll<[{}, { a: string }]>, { a: string }>>,
  Expect<Equal<MergeAll<[{ a: 1 }, { c: 2 }]>, { a: 1; c: 2 }>>,
  Expect<Equal<MergeAll<[{ a: 1; b: 2 }, { a: 2 }, { c: 3 }]>, { a: 1 | 2; b: 2; c: 3 }>>,
  Expect<Equal<MergeAll<[{ a: 1 }, { a: number }]>, { a: number }>>,
  Expect<Equal<MergeAll<[{ a: number }, { a: 1 }]>, { a: number }>>,
  Expect<Equal<MergeAll<[{ a: 1 | 2 }, { a: 1 | 3 }]>, { a: 1 | 2 | 3 }>>,
];

// ============= Your Code Here =============
type AnyObject = { [prop: PropertyKey]: any };

type CustomMerge<T extends AnyObject, U extends AnyObject> = MergeType<
  {
    [K in keyof T]: K extends keyof U ? T[K] | U[K] : T[K];
  } & {
    [K in keyof U]: K extends keyof T ? U[K] | T[K] : U[K];
  }
>;

type MergeAll<T extends AnyObject[], ObjectRes extends AnyObject = {}> = T extends [
  infer F extends AnyObject,
  ...infer Rest extends AnyObject[],
]
  ? MergeAll<Rest, CustomMerge<F, ObjectRes>>
  : ObjectRes;
