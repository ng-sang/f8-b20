//flat(: Làm phẳng mảng  )

const numbers = [1, 2, [3, [4], [5], 6]];
const result = numbers.flat(Infinity);
console.log(numbers);

console.log(result);

const flatArray = (arr) => {
  let newArr = [];
  for (const value of arr) {
    if (!Array.isArray(value)) {
      newArr.push(value);
    } else {
      const result = flatArray(value);
      newArr = newArr.concat(result);
    }
  }
  return newArr;
};
console.log(flatArray(numbers));

const numbers1 = [1, 8, 2, 9, -1];

const max1 = numbers1.reduce((acc, cur) => (cur < acc ? acc : cur));
console.log(max1);

//bài tập: lọc trùng mảng ( dùng reduce)

const users = ["User 1", "User 2", "User 3", "User 2", "User 4"];

const uniqueUsers = users.reduce((acc, curr) => {
  if (!acc.includes(curr)) {
    acc.push(curr);
    console.log(acc);
    console.log(curr);
  }
  return acc;
}, []);

console.log(uniqueUsers);

//bài tập : Chunk array
//-không dùng slice
//-dùng reduce

const numbers11 = [1, 2, 3, 4, 5, 6, 7, 8, 9];
const size = 2;
//[[1,2],[3,4],[5,6],[7,8],[9]]

// const newArr2 = numbers11.reduce(
//   (acc, cur) => {
//     if (acc[acc.length - 1].length < size) {
//       acc[acc.length - 1].length.push(cur);
//     } else {
//       return acc;
//     }
//   },
//   [[]]
// );

//Array-Like Object: Object giống mảng

function doSomething() {
  console.log(arguments);
  //Arry.from()--->chuyển Array-Like Object về Array

  //spread
  //[...arguments].forEach((item)=>{
  //console.log(item);});
}
doSomething(1, 2, 3, 4, 5, 6);

//Copy array
const a = [`An`, `hoangan.web@gmail.com`];
const b = a;
// Shallow copy
//dùng các method trả về mảng mới
//const b= a.slice(0); dùng được 1 cấp
// dùng spread
// const b =[...a];
b[0] = "An F8";

//Deep copy
// -chuyển mảng  về chuỗi json
//chuyển json ngược về mmangr
// const json = JSON.stringify(a)
// const b = JSON.parse(json)

console.log(a);
console.log(b);
