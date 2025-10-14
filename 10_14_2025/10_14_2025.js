
// //valid parenthesis

// function validParenthesis(s) {
//   const map = {
//     ")": "(",
//     "}": "{",
//     "]": "[",
//   };
//   const stack = [];
//   for (let i = 0; i < s.length; i++) {
//     let key = s[i];
//     if (key in map) {
//       if (stack.length > 0 && map[key] === stack[stack.length - 1]) {
//         stack.pop();
//       } else {
//         return false;
//       }
//     } else {
//       stack.push(key);
//     }
//   }
//   return stack.length === 0;
// }

// console.log(validParenthesis("()[]{}"))
// console.log(validParenthesis("([])"))
// console.log(validParenthesis("()[]}"))




//hybrid quick sort
// function hybridQuickSort(array, low = 0, high = array.length - 1) {
//   if (low < high) {
//     if (high - low < 10) {
//       insertionSort(array, low, high);
//       return;
//     }
//     const pi = partition(array, low, high);
//     hybridQuickSort(array, low, pi - 1);
//     hybridQuickSort(array, pi + 1, high);
//   }
// }

// function partition(array, low, high) {
//   const mid = Math.floor((low + high) / 2);
//   if (array[low] > array[mid]) swap(array, low, mid);
//   if (array[low] > array[high]) swap(array, low, high);
//   if (array[mid] > array[high]) swap(array, mid, high);
//   swap(array, mid, high);
//   const pivot = array[high];
//   let i = low - 1;
//   for (let j = low; j < high; j++) {
//     if (array[j] < pivot) {
//       i++;
//       swap(array, i, j);
//     }
//   }
//   swap(array, i + 1, high);
//   return i + 1;
// }

// function insertionSort(array, low, high) {
//   let temp, j;
//   for (let i = low; i <= high; i++) {
//     temp = array[i];
//     j = i - 1;
//     while (j >= 0 && array[j] >= temp) {
//       array[j + 1] = array[j];
//       j--;
//     }
//     array[j + 1] = temp;
//   }
// }

// function swap(array, low, high) {
//   [array[high], array[low]] = [array[low], array[high]];
// }

// const a=[25,24,23,22,21,20,19,18,2,6,8,9,1]
// hybridQuickSort(a)
// console.log(a)

//selection sort

// function selectionSort(array) {
//    let minIndex;
//   for (let i = 0; i < array.length; i++) {
//      minIndex = i;
//      for (let j = i + 1; j < array.length; j++) {
//       if (array[minIndex] > array[j]) {
//         minIndex = j;
//       }
//     }
//     if (i !== minIndex) {
//        let temp = array[i];
//        array[i] = array[minIndex];
//        array[minIndex] = temp;
//       }
//    }
// }


//recursion
function pow(x, n, result = 1) {
  if (n === 0) return result;
  if (n % 2 !== 0) result = result * x;
  x = x * x;
  n = Math.floor(n / 2);
  return pow(x, n, result);
}

console.log(pow(2,16))