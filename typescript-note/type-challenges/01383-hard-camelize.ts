// ============= Test Cases =============
import type { Equal, Expect } from "./test-utils";

type cases = [
  Expect<
    Equal<
      Camelize<{
        some_prop: string;
        prop: { another_prop: string };
        array: [
          { snake_case: string },
          { another_element: { yet_another_prop: string } },
          { yet_another_element: string },
        ];
      }>,
      {
        someProp: string;
        prop: { anotherProp: string };
        array: [{ snakeCase: string }, { anotherElement: { yetAnotherProp: string } }, { yetAnotherElement: string }];
      }
    >
  >,
];

// ============= Your Code Here =============
type Snake2Camel<S extends string> = S extends `${infer Left}_${infer Right}`
  ? `${Left}${Capitalize<Snake2Camel<Right>>}`
  : S;

type Camelize<T> = T extends any[]
  ? { [K in keyof T]: Camelize<T[K]> }
  : T extends object
    ? { [K in keyof T as K extends string ? Snake2Camel<K> : K]: Camelize<T[K]> }
    : T;
