//print max sum sub array

// function maxSum(array) {
//   let curr = array[0],
//     max = array[0],
//     temp = 0,
//     s = 0,
//     e = 0;
//   for (let i = 1; i < array.length; i++) {
//     if (array[i] > array[i] + curr) {
//       temp = i;
//       curr = array[i];
//     } else {
//       curr = array[i] + curr;
//     }
//     if (curr > max) {
//       max = curr;
//       s = temp;
//       e = i;
//     }
//   }
//   return {
//     max,
//     array: array.slice(s, e + 1),
//   };
// }

// console.log(maxSum([-2,1,-3,4,-1,2,1,-5,4]))

// p2

// function printMaxSum(array) {
//   let curr = array[0],
//     max = array[0],
//     temp = 0,
//     s = 0,
//     e = 0;
//   for (let i = 1; i < array.length; i++) {
//     if (array[i] > array[i] + curr) {
//       curr = array[i];
//       temp = i;
//     } else {
//       curr = array[i] + curr;
//     }
//     if (curr > max) {
//       max = curr;
//       s = temp;
//       e = i;
//     }
//   }
//   return {
//     max,
//     array: array.slice(s, e + 1),
//   };
// }
// console.log(printMaxSum([-4,-2,-7,-1,-3,-5]))

//p3

// function maxSum(array) {
//   let curr = array[0],
//     max = array[0],
//     temp = 0,
//     s = 0,
//     e = 0;
//   for (let i = 1; i < array.length; i++) {
//     if (array[i] > curr + array[i]) {
//       curr = array[i];
//       temp = i;
//     } else {
//       curr = array[i] + curr;
//     }
//     if (curr > max) {
//       max = curr;
//       s = temp;
//       e = i;
//     }
//   }
//   return {
//     max,
//     array: array.slice(s, e + 1),
//   };
// }

// console.log(maxSum([3,-2,5,-1,6,-3]))

//p4
// function maxSum(array) {
//   let curr = array[0],
//     max = array[0],
//     temp = 0,
//     s = 0,
//     e = 0;
//   for (let i = 1; i < array.length; i++) {
//     if (array[i] > array[i] + curr) {
//       curr = array[i];
//       temp = i;
//     } else {
//       curr = array[i] + curr;
//     }
//     if (curr > max) {
//       max = curr;
//       s = temp;
//       e = i;
//     }
//   }
//   return {
//     max,
//     array: array.slice(s, e + 1),
//   };
// }
// console.log(maxSum([-2,1,-3,4,-1,2,1,-5,4]))
// console.log(maxSum([1]))
// console.log(maxSum([5,4,-1,7,8]))

//buy and sell stocks

// function buyAndSell(array) {
//   let alreadyBought = array[0];
//   let max = 0;
//   for (let i = 1; i < array.length; i++) {
//     if (array[i] <= alreadyBought) {
//       alreadyBought = array[i];
//     } else {
//       let currentProfit = array[i] - alreadyBought;
//       max = Math.max(max, currentProfit);
//     }
//   }
//   return max;
// }
// console.log(buyAndSell([7,1,5,3,6,4]))
// console.log(buyAndSell( [7,6,4,3,1]))

//p2
// function buyAndSell(array) {
//   let alreadyBought = array[0];
//   let maxProfit = 0;
//   for (let i = 0; i < array.length; i++) {
//     if (array[i] <= alreadyBought) {
//       alreadyBought = array[i];
//     } else {
//       let currentProfit = array[i] - alreadyBought;
//       maxProfit = Math.max(currentProfit, maxProfit);
//     }
//   }
//   return maxProfit;
// }
// console.log(buyAndSell([7,1,5,3,6,4]))
// console.log(buyAndSell( [7,6,4,3,1]))

//bubble sort
// function bubbleSort(array) {
//   const lastIndex = array.length - 1;
//   let alreadySorted;
//   for (let i = 0; i <= lastIndex - 1; i++) {
//     alreadySorted = true;
//     for (let j = 0; j <= lastIndex - 1 - i; j++) {
//       if (array[j] > array[j + 1]) {
//         let temp = array[j];
//         array[j] = array[j + 1];
//         array[j + 1] = temp;
//         alreadySorted = false;
//       }
//     }
//     if (alreadySorted) break;
//   }
// }
const a = [8, 7, 6, 5, 4, 3, 2, 1];
// console.log(bubbleSort(a))
// console.log(a)

//selection sort

// function selectionSort(array) {
//   let minIndex;
//   for (let i = 0; i < array.length; i++) {
//     minIndex = i;
//     for (let j = i + 1; j < array.length; j++) {
//       if (array[minIndex] > array[j]) {
//         minIndex = j;
//       }
//     }
//     if (minIndex !== i) {
//       let temp = array[i];
//       array[i] = array[minIndex];
//       array[minIndex] = temp;
//     }
//   }
// }
// console.log(selectionSort(a))
// console.log(a)

//p2

// function selectionSort(array) {
//   let minIndex;
//   for (let i = 0; i < array.length; i++) {
//     minIndex = i;
//     for (let j = i + 1; j < array.length; j++) {
//       if (array[minIndex] > array[j]) {
//         minIndex = j;
//       }
//     }
//     if (i !== minIndex) {
//       let temp = array[i];
//       array[i] = array[minIndex];
//       array[minIndex] = temp;
//     }
//   }
// }

// console.log(selectionSort(a))
// console.log(a)

//insertion sort
// function insertionSort(array) {
//   let temp, j;
//   for (let i = 1; i < array.length; i++) {
//     j = i - 1;
//     temp = array[i];
//     while (j >= 0 && array[j] > temp) {
//       array[j + 1] = array[j];
//       j--;
//     }
//     array[j + 1] = temp;
//   }
// }
// console.log(a)
// console.log(insertionSort(a))
// console.log(a)

// p2

// function insertionSort(array) {
//   let temp, j;
//   for (let i = 1; i < array.length; i++) {
//     temp = array[i];
//     j = i - 1;
//     while (j >= 0 && array[j] > temp) {
//       array[j + 1] = array[j];
//       j--;
//     }
//     array[j + 1] = temp;
//   }
// }

// console.log(a)
// console.log(insertionSort(a))
// console.log(a)

//p3

// function insertionSort(array) {
//   let temp, j;
//   for (let i = 1; i < array.length; i++) {
//     temp = array[i];
//     j = i - 1;
//     while (j >= 0 && array[j] > temp) {
//       array[j + 1] = array[j];
//       j--;
//     }
//     array[j + 1] = temp;
//   }
// }

// console.log(a)
// console.log(insertionSort(a))
// console.log(a)

//quick sort

// function quickSort(array) {
//   if (array.length <= 1) return array;
//   const pivot = array[0];
//   const left = [];
//   const right = [];
//   for (let i = 1; i < array.length; i++) {
//     if (array[i] < pivot) {
//       left.push(array[i]);
//     } else {
//       right.push(array[i]);
//     }
//   }
//   return [...quickSort(left), pivot, ...quickSort(right)];
// }
// console.log(a);
// console.log(quickSort(a));
// console.log(a)

// p2

// function quickSort(array) {
//   if (array.length <= 1) return array;
//   const pivot = array[0];
//   const left = [];
//   const right = [];
//   for (let i = 1; i < array.length; i++) {
//     if (array[i] < pivot) {
//       left.push(array[i]);
//     } else {
//       right.push(array[i]);
//     }
//   }
//   return [...quickSort(left), pivot, ...quickSort(right)];

// }

// console.log(a);
// console.log(quickSort(a));
// console.log(a)

//in place

// function quickSort(array, low = 0, high = array.length - 1) {
//   if (low < high) {
//     const pi = partition(array, low, high);
//     quickSort(array, low, pi - 1);
//     quickSort(array, pi + 1, high);
//   }
//   return array;
// }
// function partition(array, low, high) {
//   const mid = ((low + high) / 2) | 0;
//   if (array[low] > array[mid]) swap(array, low, mid);
//   if (array[low] > array[high]) swap(array, low, high);
//   if (array[mid] > array[high]) swap(array, mid, high);
//   swap(array, mid, high);
//   const pivot = array[high];
//   i = low - 1;
//   for (let j = low; j < high; j++) {
//     if (array[j] < pivot) {
//       i++;
//       swap(array, i, j);
//     }
//   }
//   swap(array, i + 1, high);
//   return i + 1;
// }

// function swap(array, low, high) {
//   [array[high], array[low]] = [array[low], array[high]];
// }

// console.log(a);

// console.log(quickSort(a));
// console.log(a);

//p2

function quickSort(array, low = 0, high = array.length - 1) {
  if (low < high) {
    const pi = partition(array, low, high);
    quickSort(array, low, pi - 1);
    quickSort(array, pi + 1, high);
  }
}
function partition(array, low, high) {
  const mid = Math.floor((low - high) / 2) + low;
  if (array[low] > array[mid]) swap(array, low, mid);
  if (array[low] > array[high]) swap(array, low, high);
  if (array[mid] > array[high]) swap(array, mid, high);
  swap(array, mid, high);
  const pivot = array[high];
  const i = low - 1;
  for (let j = low; j < high; j++) {
    if (array[j] < pivot) {
      i++;
      swap(array, i, j);
    }
  }
  swap(array, i + 1, high);
  return i + 1;
}

function swap(array, low, high) {
  [array[high], array[low]] = [array[low], array[high]];
}
