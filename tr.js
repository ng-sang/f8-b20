const arr = [1, 2, 3, 4];

const ab = arr.reduce((value, index) => {
  console.log(value);
  console.log("...", index);
  return value + index;
});
console.log(ab);
