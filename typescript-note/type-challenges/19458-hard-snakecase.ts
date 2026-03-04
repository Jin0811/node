// ============= Test Cases =============
import type { Equal, Expect } from "./test-utils";

type cases = [
  Expect<Equal<SnakeCase<"hello">, "hello">>,
  Expect<Equal<SnakeCase<"userName">, "user_name">>,
  Expect<Equal<SnakeCase<"getElementById">, "get_element_by_id">>,
  Expect<
    Equal<SnakeCase<"getElementById" | "getElementByClassNames">, "get_element_by_id" | "get_element_by_class_names">
  >,
];

// ============= Your Code Here =============

// 方式1：
// type SnakeCase<T extends string, StringRes extends string = ""> = T extends `${infer F}${infer R}`
//   ? SnakeCase<R, `${StringRes}${F extends Uppercase<F> ? `_${Lowercase<F>}` : F}`>
//   : StringRes;

// 方式2：
// type SnakeCase<T extends string> = T extends `${infer F}${infer R}` ? `${Lowercase<F>}${SnakeCaseBody<R>}` : T;

// type SnakeCaseBody<T extends string> = T extends `${infer F}${infer R}`
//   ? `${Uppercase<F> extends F ? `_${Lowercase<F>}` : F}${SnakeCaseBody<R>}`
//   : T;

type SnakeCase<T> = T extends `${infer A}${infer R}`
  ? Uppercase<A> extends A
    ? `_${Lowercase<A>}${SnakeCase<R>}`
    : `${A}${SnakeCase<R>}`
  : "";
