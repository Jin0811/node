// 生成数组
const generateArray = <T extends string | number>(item: T, len: number) => Array(5).fill(item);

const arr1 = generateArray("数组元素", 5);
console.log(arr1);

const arr2 = generateArray(1, 10);
console.log(arr2);
