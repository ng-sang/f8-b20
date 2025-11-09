//bài 1:
console.log("bài 1");

const myArr = [
  [1, 2, 3],
  [4, 5, 6],
  [7, 8, 9],
];

// Tổng từng hàng
const rowSums = myArr.map(function (row) {
  const sumOfRow = row.reduce(function (sum, num) {
    return sum + num;
  }, 0);
  return sumOfRow;
});
console.log(rowSums);

const colSums = myArr[0].map(function (_, colIndex) {
  const sumOfColumn = myArr.reduce(function (sum, row) {
    return sum + row[colIndex];
  }, 0);
  return sumOfColumn;
});

console.log(colSums); // [12, 15, 18]

const filteredRows = myArr.filter(function (row) {
  const sumOfRow = row.reduce(function (sum, num) {
    return sum + num;
  }, 0);

  if (sumOfRow > 10) {
    return true; // Giữ lại hàng này
  } else {
    return false; // Loại bỏ hàng này
  }
});

console.log(filteredRows); // [[4, 5, 6], [7, 8, 9]]
//bài 2:
console.log("bài 2");
const myArr1 = [
  ["hello", "world"],
  ["javascript", "php"],
  ["css", "html"],
];

const upperCaseArr = myArr1.map(function (row) {
  return row.map(function (word) {
    return word.toUpperCase();
  });
});

console.log("Mảng viết hoa:", upperCaseArr);

const filteredArr = myArr1.map(function (row) {
  return row.filter(function (word) {
    return word.length > 4;
  });
});

console.log("Mảng sau khi lọc:", filteredArr);

const flatArr = myArr1.reduce(function (acc, row) {
  return acc.concat(row);
}, []);

console.log("Mảng 1 chiều:", flatArr);

//bài 3:
console.log("bài 3");

const myArr3 = [
  [2, 4, 6],
  [8, 10, 12],
  [14, 16, 18],
];

// Lấy ra các phần tử trên đường chéo chính
const mainDiagonal = myArr3.map(function (row, index) {
  return row[index];
});
console.log("Đường chéo chính:", mainDiagonal);

// Lấy ra các phần tử trên đường chéo phụ
const secondaryDiagonal = myArr3.map(function (row, index) {
  return row[row.length - 1 - index];
});
console.log("Đường chéo phụ:", secondaryDiagonal);

// Tính tổng của đường chéo chính
const sumMain = mainDiagonal.reduce(function (sum, value) {
  return sum + value;
}, 0);

// Tính tổng của đường chéo phụ
const sumSecondary = secondaryDiagonal.reduce(function (sum, value) {
  return sum + value;
}, 0);

console.log("Tổng đường chéo chính:", sumMain);
console.log("Tổng đường chéo phụ:", sumSecondary);

//bài 4:
console.log("bài 4");

const scores = [
  [8, 9, 7], // học sinh 1
  [6, 5, 7], // học sinh 2
  [10, 9, 8], // học sinh 3
];
const sum3 = scores.map(function (row) {
  const sumOfRow3 = row.reduce(function (sum, nun) {
    return sum + nun;
  }, 0);

  return sumOfRow3 / 3;
});
console.log(sum3);

const sum4 = scores.map(function (row) {
  const sumOfRow3 = row.filter(function (sum) {
    return sum >= 8;
  }, 0);

  return sumOfRow3;
});
console.log(sum4);

const newScores = [];

for (let i = 0; i < scores.length; i++) {
  const studentScores = [];
  for (let j = 0; j < scores[i].length; j++) {
    let newScore = scores[i][j];
    if (newScore < 10) {
      newScore = newScore + 1;
    }
    studentScores.push(newScore);
  }

  newScores.push(studentScores);
}

console.log("Mảng điểm sau khi tăng:", newScores);
