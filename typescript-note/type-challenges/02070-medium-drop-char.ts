// ============= Test Cases =============
import type { Equal, Expect } from "./test-utils";

type cases = [
  // @ts-expect-error
  Expect<Equal<DropChar<"butter fly!", "">, "butterfly!">>,
  Expect<Equal<DropChar<"butter fly!", " ">, "butterfly!">>,
  Expect<Equal<DropChar<"butter fly!", "!">, "butter fly">>,
  Expect<Equal<DropChar<"    butter fly!        ", " ">, "butterfly!">>,
  Expect<Equal<DropChar<" b u t t e r f l y ! ", " ">, "butterfly!">>,
  Expect<Equal<DropChar<" b u t t e r f l y ! ", "b">, "  u t t e r f l y ! ">>,
  Expect<Equal<DropChar<" b u t t e r f l y ! ", "t">, " b u   e r f l y ! ">>,
];

// ============= Your Code Here =============
type DropChar<T extends string, U extends string = "", StringRes extends string = ""> = T extends `${infer F}${infer R}`
  ? F extends U
    ? DropChar<R, U, StringRes>
    : DropChar<R, U, `${StringRes}${F}`>
  : StringRes;
