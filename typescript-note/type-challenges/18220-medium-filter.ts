// ============= Test Cases =============
import type { Equal, Expect } from './test-utils'

type Falsy = false | 0 | '' | null | undefined

type cases = [
  Expect<Equal<Filter<[0, 1, 2], 2>, [2]>>,
  Expect<Equal<Filter<[0, 1, 2], 0 | 1>, [0, 1]>>,
  Expect<Equal<Filter<[0, 1, 2], Falsy>, [0]>>,
]


// ============= Your Code Here =============
type AnyArray = readonly any[];
type Filter<T extends AnyArray, U, List extends AnyArray = []> = T extends [infer F, ...infer R] ? (F extends U ? Filter<R, U, [...List, F]> : Filter<R, U, List>) : List;