// //return the most frequent number
// function mostFrequent(array) {
//   const map = {};
//   for (let i = 0; i < array.length; i++) {
//     if (map[array[i]] !== undefined) {
//       map[array[i]]++;
//     } else {
//       map[array[i]] = 1;
//     }
//   }
//   console.log(map);
//   let max = {
//     total: 0,
//     number: 0,
//   };
//   for (key in map) {
//     if (map[key] > max.total) {
//       max.total = map[key];
//       max.number = +key;
//     }
//   }
//   return max.number
// }
// console.log(mostFrequent([1, 1, 1, 2, 4, 2, 5, 5, 5, 5, 3, 5]));

//total max
// function total(array) {
//   const map = {};
//   for (let i = 0; i < array.length; i++) {
//     if (map[array[i]] !== undefined) {
//       map[array[i]]++;
//     } else {
//       map[array[i]] = 1;
//     }
//   }
//   console.log(map);
//   let max = 0;
//   for (let key in map) {
//     max = map[key] > max ? map[key] : max;
//   }
//   let total = 0;
//   for (key in map) {
//     if (max === map[key]) {
//       total = total + max;
//     }
//   }
//   return total;
// }

// console.log(total([1, 1, 1, 1, 1, 2, 4, 2, 5, 5, 5, 5, 3, 5]));
// console.log(total([1,2,3,4,5]));

//topK frequent number in array
// function topK(array, k) {
//   const map = {};
//   for (let i = 0; i < array.length; i++) {
//     if (map[array[i]] !== undefined) {
//       map[array[i]]++;
//     } else {
//       map[array[i]] = 1;
//     }
//   }
//   console.log(map);
//   const bucketsArray = new Array(array.length + 1)
//     .fill(undefined)
//     .map(() => []);
//   console.log(bucketsArray);

//   for (let key in map) {
//     bucketsArray[map[key]].push(parseInt(key));
//   }
//   console.log(bucketsArray);
//   const result = [];
//   for (let i = bucketsArray.length - 1; i >= 0 && result.length < k; i--) {
//     if (bucketsArray[i].length > 0) {
//       for (elem of bucketsArray[i]) {
//         if (result.length < k) {
//           result.push(elem);
//         }
//       }
//     }
//   }
//   return result;
// }

// console.log(topK([1, 1, 1, 1, 2, 4, 2, 5, 5, 5, 5, 3, 5],3));

//practice--once more
function top(array, k) {
  const map = {};
  for (let i = 0; i < array.length; i++) {
    if (map[array[i]] !== undefined) {
      map[array[i]]++;
    } else {
      map[array[i]] = 1;
    }
  }
  console.log(map);
  const bucketsArray = new Array(array.length + 1).fill(null).map(() => []);
  console.log(bucketsArray);

  for (let key in map) {
    bucketsArray[map[key]].push(parseInt(key));
  }
  console.log(bucketsArray);

  const result = [];
  for (let i = bucketsArray.length - 1; i >= 0 && result.length < k; i--) {
    if (bucketsArray[i].length > 0) {
      for (elem of bucketsArray[i]) {
        if (result.length < k) {
          result.push(elem);
        }
      }
    }
  }
  return result;
}
console.log(top([1, 1, 1, 1, 2, 4, 2, 5, 5, 5, 5, 3, 5], 3));
