// ============= Test Cases =============
import type { Equal, Expect } from "./test-utils";

type cases = [
  Expect<Equal<GreaterThan<1, 0>, true>>,
  Expect<Equal<GreaterThan<5, 4>, true>>,
  Expect<Equal<GreaterThan<4, 5>, false>>,
  Expect<Equal<GreaterThan<0, 0>, false>>,
  Expect<Equal<GreaterThan<10, 9>, true>>,
  Expect<Equal<GreaterThan<20, 20>, false>>,
  Expect<Equal<GreaterThan<10, 100>, false>>,
  Expect<Equal<GreaterThan<111, 11>, true>>,
  Expect<Equal<GreaterThan<1234567891011, 1234567891010>, true>>,
];

// ============= Your Code Here =============
type SplitString<S extends string> = S extends `${infer D}${infer Rest}` ? [D, ...SplitString<Rest>] : [];

// prettier-ignore
type DigitGreaterThan<A extends string, B extends string> = 
  A extends '0' ? (B extends '0' ? false : false) :
  A extends '1' ? (B extends '0' ? true : B extends '1' ? false : false) :
  A extends '2' ? (B extends '0' | '1' ? true : B extends '2' ? false : false) :
  A extends '3' ? (B extends '0' | '1' | '2' ? true : B extends '3' ? false : false) :
  A extends '4' ? (B extends '0' | '1' | '2' | '3' ? true : B extends '4' ? false : false) :
  A extends '5' ? (B extends '0' | '1' | '2' | '3' | '4' ? true : B extends '5' ? false : false) :
  A extends '6' ? (B extends '0' | '1' | '2' | '3' | '4' | '5' ? true : B extends '6' ? false : false) :
  A extends '7' ? (B extends '0' | '1' | '2' | '3' | '4' | '5' | '6' ? true : B extends '7' ? false : false) :
  A extends '8' ? (B extends '0' | '1' | '2' | '3' | '4' | '5' | '6' | '7' ? true : B extends '8' ? false : false) :
  A extends '9' ? (B extends '0' | '1' | '2' | '3' | '4' | '5' | '6' | '7' | '8' ? true : B extends '9' ? false : false) :
  never;

// prettier-ignore
type CompareDigitArrays<
  A extends string[],
  B extends string[]
> = A extends [infer ADigit extends string, ...infer ARest extends string[]]
  ? B extends [infer BDigit extends string, ...infer BRest extends string[]]
    ? DigitGreaterThan<ADigit, BDigit> extends true
      ? true
      : DigitGreaterThan<ADigit, BDigit> extends false
      ? CompareDigitArrays<ARest, BRest>
      : false
    : true // A is longer than B
  : false; // B is longer than A

type GreaterThan<A extends number, B extends number> = CompareDigitArrays<SplitString<`${A}`>, SplitString<`${B}`>>;
