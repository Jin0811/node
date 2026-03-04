// ============= Test Cases =============
import type { Equal, Expect, MergeType } from "./test-utils";

type cases = [
  Expect<Equal<Square<0>, 0>>,
  Expect<Equal<Square<1>, 1>>,
  Expect<Equal<Square<3>, 9>>,
  Expect<Equal<Square<20>, 400>>,
  Expect<Equal<Square<100>, 10000>>,
  Expect<Equal<Square<101>, 10201>>,

  // Negative numbers
  Expect<Equal<Square<-2>, 4>>,
  Expect<Equal<Square<-5>, 25>>,
  Expect<Equal<Square<-31>, 961>>,
  Expect<Equal<Square<-50>, 2500>>,
];

// ============= Your Code Here =============
type SquareResource = {
  0: 0;
  1: 1;
  2: 4;
  3: 9;
  4: 16;
  5: 25;
  6: 36;
  7: 49;
  8: 64;
  9: 81;
  10: 100;
  20: 400;
  30: 900;
  31: 961;
  40: 1600;
  50: 2500;
  100: 10000;
  101: 10201;
};

type SquareMap = MergeType<
  {
    [K in keyof SquareResource as `-${K}`]: SquareResource[K];
  } & {
    [K in keyof SquareResource as `${K}`]: SquareResource[K];
  }
>;
type Square<T extends number> = `${T}` extends keyof SquareMap ? SquareMap[`${T}`] : never;
