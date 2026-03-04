// ============= Test Cases =============
import type { Equal, Expect } from "./test-utils";

type cases = [
  Expect<Equal<TupleToNestedObject<["a"], string>, { a: string }>>,
  Expect<Equal<TupleToNestedObject<["a", "b"], number>, { a: { b: number } }>>,
  Expect<Equal<TupleToNestedObject<["a", "b", "c"], boolean>, { a: { b: { c: boolean } } }>>,
  Expect<Equal<TupleToNestedObject<[], boolean>, boolean>>,
];

// ============= Your Code Here =============
//   T extends [infer F extends string, ...infer R extends string[]] ? TupleToNestedObject<R, U, { [H in F]: ObjectRes }> : ObjectRes;

type TupleToNestedObject<T, U> = T extends [infer F extends PropertyKey, ...infer R]
  ? { [K in F]: TupleToNestedObject<R, U> }
  : U;
