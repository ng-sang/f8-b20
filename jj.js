console.log("bài 1:");

const arr = [[1, 2, 3], [4, 5], [6]];

const sum = arr.flat().reduce((acc, index) => {
  return acc + index;
}, 0);

console.log(sum);

console.log("bài 2:");

const arr2 = [
  [1, 2],
  [3, 4],
  [5, 6],
];

const sum2 = [];
for (const element of arr2) {
  for (const element2 of element) {
    sum2.push(element2);
  }
}
console.log(sum2);

console.log("bài 3:");
const arr3 = [
  [1, 2, 3],
  [4, 5, 6],
];
let aa = 0;
for (let index = 0; index < arr3.length; index++) {
  const element = arr3[index];

  for (let index1 = 0; index1 < element.length; index1++) {
    const element1 = element[index1];
    if (element1 % 2 === 0) {
      aa++;
    }
  }
}
console.log(aa);

console.log("bài 4:");

const arr4 = [[3, 9], [1, 5, 10], [8]];
let maxA = 0;
for (const element of arr4) {
  for (const element2 of element) {
    if (maxA < element2) {
      maxA = element2;
    }
  }
}
console.log(maxA);

console.log("bài 5:");

const arr5 = [
  [1, 2, 3],
  [2, 3, 4],
  [4, 5],
];
let abc = 0;

const arr6 = arr5.flat();

const arr7 = arr6.reduce((acc, index) => {
  if (!acc.includes(index)) {
    // Kiểm tra nếu phần tử chưa tồn tại trong acc
    acc.push(index);
  }

  return acc;
}, []);

console.log(arr7);
