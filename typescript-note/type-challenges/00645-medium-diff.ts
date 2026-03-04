// ============= Test Cases =============
import type { Equal, Expect, MergeType } from "./test-utils";

type Foo = {
  name: string;
  age: string;
};
type Bar = {
  name: string;
  age: string;
  gender: number;
};
type Coo = {
  name: string;
  gender: number;
};

type cases = [
  Expect<Equal<Diff<Foo, Bar>, { gender: number }>>,
  Expect<Equal<Diff<Bar, Foo>, { gender: number }>>,
  Expect<Equal<Diff<Foo, Coo>, { age: string; gender: number }>>,
  Expect<Equal<Diff<Coo, Foo>, { age: string; gender: number }>>,
];

// ============= Your Code Here =============
type AnyObject = { [prop: PropertyKey]: any };
type Diff<T extends AnyObject, U extends AnyObject> = MergeType<
  { [K in keyof T as K extends keyof U ? never : K]: T[K] } & { [K in keyof U as K extends keyof T ? never : K]: U[K] }
>;
