// ============= Test Cases =============
import type { Equal, Expect } from "./test-utils";

type cases = [
  Expect<Equal<ConstructTuple<0>, []>>,
  Expect<Equal<ConstructTuple<2>, [unknown, unknown]>>,
  Expect<Equal<ConstructTuple<999>["length"], 999>>,
  // @ts-expect-error
  Expect<Equal<ConstructTuple<1000>["length"], 1000>>,
];

// ============= Your Code Here =============

// 判断ArrayRes的长度是否等于T，如果不等于，则说明还未填充完成，则递归进行填充；如果等于，则说明填充完成，返回ArrayRes
type ConstructTuple<T extends number, ArrayRes extends unknown[] = []> = T extends ArrayRes["length"]
  ? ArrayRes
  : ConstructTuple<T, [...ArrayRes, unknown]>;
