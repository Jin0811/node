// ============= Test Cases =============
import type { Equal, Expect } from "./test-utils";

type cases = [
  Expect<Equal<DropString<"butter fly!", "">, "butter fly!">>,
  Expect<Equal<DropString<"butter fly!", " ">, "butterfly!">>,
  Expect<Equal<DropString<"butter fly!", "but">, "er fly!">>,
  Expect<Equal<DropString<" b u t t e r f l y ! ", "but">, "     e r f l y ! ">>,
  Expect<Equal<DropString<"    butter fly!        ", " ">, "butterfly!">>,
  Expect<Equal<DropString<" b u t t e r f l y ! ", " ">, "butterfly!">>,
  Expect<Equal<DropString<" b u t t e r f l y ! ", "but">, "     e r f l y ! ">>,
  Expect<Equal<DropString<" b u t t e r f l y ! ", "tub">, "     e r f l y ! ">>,
  Expect<Equal<DropString<" b u t t e r f l y ! ", "b">, "  u t t e r f l y ! ">>,
  Expect<Equal<DropString<" b u t t e r f l y ! ", "t">, " b u   e r f l y ! ">>,
];

// ============= Your Code Here =============
/**
 * @description 字符串转联合类型
 * @example "fb" => "f" | "b"
 */
type StringToUnion<S extends string, T = never> = S extends `${infer F}${infer R}` ? StringToUnion<R, T | F> : T;

/**
 * @description 利用递归的思路，每一次都将第一个字符串与生成的联合类型进行条件运算
 * @description 如果符合，就进行下一次比较，且不存储此字符串；如果不符合，就进行下一次递归，且存储此字符串
 */
type DropString<T extends string, U extends string, StringRes extends string = ""> = T extends `${infer F}${infer R}`
  ? F extends StringToUnion<U>
    ? DropString<R, U, StringRes>
    : DropString<R, U, `${StringRes}${F}`>
  : StringRes;

/**
 * 实现方式二：反向对比，构造一个新字符串，然后判断给定的R是否符合新字符串
 */
type DropString2<S extends string, R extends string> = S extends `${infer Ch}${infer Rest}`
  ? R extends `${string}${Ch}${string}`
    ? DropString2<Rest, R>
    : `${Ch}${DropString2<Rest, R>}`
  : "";
