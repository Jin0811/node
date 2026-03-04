// ============= Test Cases =============
import type { Equal, Expect } from "./test-utils";

type cases = [
  Expect<Equal<Pascal<1>, [[1]]>>,
  Expect<Equal<Pascal<3>, [[1], [1, 1], [1, 2, 1]]>>,
  Expect<Equal<Pascal<5>, [[1], [1, 1], [1, 2, 1], [1, 3, 3, 1], [1, 4, 6, 4, 1]]>>,
  Expect<
    Equal<
      Pascal<7>,
      [[1], [1, 1], [1, 2, 1], [1, 3, 3, 1], [1, 4, 6, 4, 1], [1, 5, 10, 10, 5, 1], [1, 6, 15, 20, 15, 6, 1]]
    >
  >,
];

// ============= Your Code Here =============
type Counter<T extends number, R extends unknown[] = []> = R["length"] extends T ? R : Counter<T, [...R, unknown]>;

type Addition<X extends number, Y extends number> = [...Counter<X>, ...Counter<Y>]["length"];

type ArrayAddition<A extends number[], B extends number[]> = [A, B] extends [
  [infer FirstA extends number, ...infer RestA extends number[]],
  [infer FirstB extends number, ...infer RestB extends number[]],
]
  ? [Addition<FirstA, FirstB>, ...ArrayAddition<RestA, RestB>]
  : [];

type Pascal<N extends number, Row extends number[] = [1]> = Row["length"] extends N
  ? [Row]
  : [Row, ...Pascal<N, ArrayAddition<[...Row, 0], [0, ...Row]>>];
