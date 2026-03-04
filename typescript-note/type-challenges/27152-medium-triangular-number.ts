// ============= Test Cases =============
import type { Equal, Expect } from "./test-utils";

type cases = [
  Expect<Equal<Triangular<0>, 0>>,
  Expect<Equal<Triangular<1>, 1>>,
  Expect<Equal<Triangular<3>, 6>>,
  Expect<Equal<Triangular<10>, 55>>,
  Expect<Equal<Triangular<20>, 210>>,
  Expect<Equal<Triangular<55>, 1540>>,
  Expect<Equal<Triangular<100>, 5050>>,
];

// ============= Your Code Here =============

/**
 * Fill 用于生成一个长度为 N，元素为 U 的数组
 */
type Fill<N extends number, U = "", ArrayRes extends U[] = []> = N extends ArrayRes["length"]
  ? ArrayRes
  : Fill<N, U, [...ArrayRes, U]>;

/**
 * 对于给定的数字N，求这个数字的三角形数
 * 我们引入两个临时变量：
 * Temp 是一个数组，每次递归，长度都会增加1
 * ArrayRes 是一个数组，每次递归，长度都会增加Temp["length"]
 * 当Temp的长度等于N时，停止递归，这样我们每次递归都往ArrayRes当中添加元素，且增加的元素的长度依次为 0 1 2 3 ... N-1
 * 最终停止递归的时候，ArrayRes当中刚好存放了 0 + 1 + 3 + ... + (N-1) 个元素，最后再填充N个元素，就计算出了三角形数
 *
 * 0    0
 * 1    0 + 1
 * 2    0 + 1 + 2
 * 3    0 + 1 + 2 + 3
 *
 * 以N=3为例子，Temp.length记作len
 * 第一次：N（3）不等于len（0）；Temp当中添加1个元素；ArrayRes当中填充0个元素，并展开旧数组，此时ArrayRes=[]
 * 第二次：N（3）不等于len（1）；Temp当中添加1个元素；ArrayRes当中填充1个元素，并展开旧数组，此时ArrayRes=[""]
 * 第三次：N（3）不等于len（2）；Temp当中添加1个元素；ArrayRes当中填充2个元素，并展开旧数组，此时ArrayRes=["", "", ""]
 * 第四次：N（3）等于len（3）；返回一个新数组，新数组中先填充N个元素，再展开ArrayRes，此时新数组等于["", "", "", "", "", ""]
 * 至此，递归结束，也得到了N的三角数
 */
type Triangular<
  N extends number,
  Temp extends unknown[] = [],
  ArrayRes extends unknown[] = [],
> = N extends Temp["length"]
  ? [...Fill<N>, ...ArrayRes]["length"]
  : Triangular<N, [...Temp, ""], [...Fill<Temp["length"]>, ...ArrayRes]>;

/**
 * Deepseek 给出的更简洁的实现
 */
type TriangularByAi<
  N extends number,
  Temp extends unknown[] = [],
  Sum extends unknown[] = [],
> = N extends Temp["length"] ? Sum["length"] : Triangular<N, [...Temp, unknown], [...Sum, ...Temp, unknown]>;
