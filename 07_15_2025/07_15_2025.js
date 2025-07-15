//practices

// //quick sort practice
// function quickSort(array) {
//   if (array.length <= 1) return array;
//   const pivot = array[0];
//   const left = [];
//   const right = [];
//   for (let i = 1; i < array.length; i++) {
//     if (pivot < array[i]) {
//       right.push(array[i]);
//     } else {
//       left.push(array[i]);
//     }
//   }
//   return [...quickSort(left), pivot, ...quickSort(right)];
// }
// console.log(quickSort([5,6,8,97,1,340,0,5,-8]))

//topK
function topK(array, k) {
  const map = {};
  for (let i = 0; i < array.length; i++) {
    if (map[array[i]] !== undefined) {
      map[array[i]]++;
    } else {
      map[array[i]] = 1;
    }
  }
  const bucketsArray = new Array(array.length + 1).fill(null).map(() => []);

  for (const key in map) {
    bucketsArray[map[key]].push(parseInt(key));
  }
  const result = [];
  console.log(bucketsArray);
  for (let i = bucketsArray.length - 1; i >= 0 && result.length < k; i--) {
    if (bucketsArray[i].length > 0) {
      for (elem of bucketsArray[i]) {
        if (result.length < k) {
          result.push(elem);
        }
      }
    }
  }
  console.log(result);
  return result;
}
console.log(topK([2, 2, 3, 4, 1, 1, 1, 1, 4, 4, 8, 8, 8], 2));

//pow
// function pow(x, n) {
//   let result = 1;
//   while (n > 0) {
//     if (n % 2 !== 0) {
//       result = result * x;
//     }
//     x = x * x;
//     n = Math.floor(n / 2);
//   }
//   return result;
// }

// console.log(pow(2,18))

//quick sort practice
function quickSort(array) {
  if (array.length <= 1) return array;
  const pivot = array[0];
  const left = [];
  const right = [];
  for (let i = 1; i < array.length; i++) {
    if (pivot < array[i]) {
      right.push(array[i]);
    } else {
      left.push(array[i]);
    }
  }
  return [...quickSort(left), pivot, ...quickSort(right)];
}
const a=[65,64,6,62,61]
console.log(quickSort(a))
console.log(a)

