// ============= Test Cases =============
import type { Equal, Expect } from "./test-utils";

interface Cat {
  type: "cat";
  breeds: "Abyssinian" | "Shorthair" | "Curl" | "Bengal";
}

interface Dog {
  type: "dog";
  breeds: "Hound" | "Brittany" | "Bulldog" | "Boxer";
  color: "brown" | "white" | "black";
}

type Animal = Cat | Dog;

type cases = [Expect<Equal<LookUp<Animal, "dog">, Dog>>, Expect<Equal<LookUp<Animal, "cat">, Cat>>];

// ============= Your Code Here =============

/**
 * 方式一：不通用，只适用与Cat和Dog
 * U["type"] 得到的是一个联合类型 "cat" | "dog"，这是因为Animal是一个联合类型
 * 得到联合类型之后，再利用&交叉类型，获取到最终的单个的类型，根据此类型来判断返回哪一个类型
 */
// type LookUp<U extends Animal, T extends string> = U["type"] & T extends "dog" ? Dog : Cat;

/**
 * 方式二：更通用的工具类型，只要类型满足{type: any}都有可以提取到类型
 */
type LookUp<U, T extends string> = U extends { type: T } ? U : never;
