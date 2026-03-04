// ============= Test Cases =============
import type { Equal, Expect } from "./test-utils";

type cases = [
  Expect<Equal<CamelCase<"foobar">, "foobar">>,
  Expect<Equal<CamelCase<"FOOBAR">, "foobar">>,
  Expect<Equal<CamelCase<"foo_bar">, "fooBar">>,
  Expect<Equal<CamelCase<"foo__bar">, "foo_Bar">>,
  Expect<Equal<CamelCase<"foo_$bar">, "foo_$bar">>,
  Expect<Equal<CamelCase<"foo_bar_">, "fooBar_">>,
  Expect<Equal<CamelCase<"foo_bar__">, "fooBar__">>,
  Expect<Equal<CamelCase<"foo_bar_$">, "fooBar_$">>,
  Expect<Equal<CamelCase<"foo_bar_hello_world">, "fooBarHelloWorld">>,
  Expect<Equal<CamelCase<"HELLO_WORLD_WITH_TYPES">, "helloWorldWithTypes">>,
  Expect<Equal<CamelCase<"-">, "-">>,
  Expect<Equal<CamelCase<"">, "">>,
  Expect<Equal<CamelCase<"😎">, "😎">>,
];

// ============= Your Code Here =============

/**
 * Uppercase<R1> extends Lowercase<R1>
 * 这个条件判断 R1 是否为字母：
 * 对于字母：Uppercase<R1> !== Lowercase<R1>，例如：Uppercase<'a'> = 'A'，Lowercase<'a'> = 'a'，两者不同
 * 对于非字母（数字、特殊字符）：Uppercase<R1> === Lowercase<R1>，例如：Uppercase<'1'> = '1'，Lowercase<'1'> = '1'，两者相同
 */
type CamelCase<S extends string> = S extends `${infer L}_${infer R1}${infer R2}`
  ? Uppercase<R1> extends Lowercase<R1>
    ? `${Lowercase<L>}_${CamelCase<`${R1}${R2}`>}`
    : `${Lowercase<L>}${Uppercase<R1>}${CamelCase<R2>}`
  : Lowercase<S>;
