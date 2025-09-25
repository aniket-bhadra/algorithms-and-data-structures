// in place merge sort
// function mergeSort(array, low = 0, high = array.length - 1) {
//   if (low >= high) return array;
//   const mid = Math.floor((low + high) / 2);
//   mergeSort(array, low, mid);
//   mergeSort(array, mid + 1, high);
//   merge(array, low, mid, high);
// }
// function merge(array, low, mid, high) {
//   let leftStartingIndex = low;
//   let rightStartingIndex = mid + 1;
//   if (array[mid] <= array[rightStartingIndex]) return;
//   while (leftStartingIndex <= mid && rightStartingIndex <= high) {
//     if (array[leftStartingIndex] <= array[rightStartingIndex]) {
//       leftStartingIndex++;
//     } else {
//       let index = rightStartingIndex;
//       let value = array[rightStartingIndex];
//       while (index !== leftStartingIndex) {
//         array[index] = array[index - 1];
//         index--;
//       }
//       array[leftStartingIndex] = value;
//       leftStartingIndex++;
//       rightStartingIndex++;
//       mid++;
//     }
//   }
// }
// const a = [25, 24, 23, 22, 21, 20];
// mergeSort(a);
// console.log(a);

//in place merge sort -- practice
// function mergeSort(array, low = 0, high = array.length - 1) {
//   if (low >= high) return array;
//   const mid = ((low + high) / 2) | 0;
//   mergeSort(array, low, mid);
//   mergeSort(array, mid + 1, high);
//   merge(array, low, mid, high);
// }
// function merge(array, low, mid, high) {
//   let left = low;
//   let right = mid + 1;
//   if (array[mid] <= array[right]) return array;
//   while (left <= mid && right <= high) {
//     if (array[left] < array[right]) {
//       left++;
//     } else {
//       let index = right;
//       const value = array[right];
//       while (index !== left) {
//         array[index] = array[index-1];
//         index--;
//       }
//       array[left] = value;
//       left++;
//       right++;
//       mid++;
//     }
//   }
// }

// const a = [25, 24, 23, 22, 21, 20];
// mergeSort(a);
// console.log(a);

//in place merge sort -p3

// function mergeSort(array, low = 0, high = array.length - 1) {
//   if (low >= high) return array;
//   const mid = ((low + high) / 2) | 0;
//   mergeSort(array, low, mid);
//   mergeSort(array, mid + 1, high);
//   merge(array, low, mid, high);
// }

// function merge(array, low, mid, high) {
//   let left = low;
//   let right = mid + 1;
//   if (array[mid] <= array[high]) return;
//   while (left <= mid && right <= high) {
//     if (array[left] < array[right]) {
//       left++;
//     } else {
//       let index = right;
//       const value = array[right];
//       while (left !== index) {
//         array[index] = array[index - 1];
//         index--;
//       }
//       array[left] = value;
//       left++;
//       right++;
//       mid++;
//     }
//   }
// }

// const a = [25, 24, 23, 22, 21, 20];
// mergeSort(a);
// console.log(a);

//merge sort
// function mergeSort(array) {
//   if (array.length <= 1) return array;
//   const mid = (array.length / 2) | 0;
//   const left = mergeSort(array.slice(0, mid));
//   const right = mergeSort(array.slice(mid));
//   return merge(left, right);
// }
// function merge(left, right) {
//   let i = 0,
//     j = 0;
//   const result = [];
//   while (i < left.length && j < right.length) {
//     if (left[i] > right[j]) {
//       result.push(right[j]);
//       j++;
//     } else {
//       result.push(left[i]);
//       i++;
//     }
//   }
//   return [...result, ...left.slice(i), ...right.slice(j)];
// }
const a = [25, 24, 23, 22, 21, 20];
// mergeSort(a);
// console.log(a);
// console.log(mergeSort(a))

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
// console.log(quickSort(a))
// console.log(a)

//in place quick sort
// function quickSort(array, low = 0, high = array.length - 1) {
//   if (low < high) {
//     const pi = partition(array, low, high);
//     quickSort(array, low, pi - 1);
//     quickSort(array, pi + 1, high);
//   }
// }
// function partition(array, low, high) {
//   const mid = ((low + high) / 2) | 0;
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

// function swap(array, low, high) {
//   [array[high], array[low]] = [array[low], array[high]];
// }

// console.log(quickSort(a))
// console.log(a)

//in place merge sort
// function mergeSort(array, low = 0, high = array.length - 1) {
//   if (low>=high) return array;
//   const mid = ((low + high) / 2) | 0;
//   mergeSort(array, low, mid);
//   mergeSort(array, mid + 1, high);
//   merge(array, low, mid, high);
// }
// function merge(array, low, mid, high) {
//   let left = low;
//   let right = mid + 1;
//   if (array[mid] <= array[right]) return;
//   while (left <= mid && right <= high) {
//     if (array[left] <= array[right]) {
//       left++;
//     } else {
//       let index = right;
//       const value = array[right];
//       while (left !== index) {
//         array[index] = array[index - 1];
//         index--;
//       }
//       array[left] = value;
//       left++;
//       mid++;
//       right++;
//     }
//   }
// }
// mergeSort(a)
// console.log(a)

//merge sort
function mergeSort(array) {
  if (array.length <= 1) return array;
  const mid = (array.length / 2) | 0;
  const left = mergeSort(array.slice(0, mid));
  const right = mergeSort(array.slice(mid));
  return merge(left, right);
}

function merge(left, right) {
  let i = 0,
    j = 0;
  const result = [];
  while (i < left.length && j < right.length) {
    if (left[i] > right[j]) {
      result.push(right[j]);
      j++;
    } else {
      result.push(left[i]);
      i++;
    }
  }
  return [...result, ...left.slice(i), ...right.slice(j)];
}

console.log(a);
console.log(mergeSort(a));
console.log(a);

//Find First and Last Position of Element in Sorted Array

//O(n)

function findIndex(array, target) {
  let left = -1,
    right = -1;
  for (let i = 0; i < array.length; i++) {
    if (array[i] === target) {
      if (left === -1) left = i;
      right = i;
    }
  }
  return [left, right];
}

console.log(findIndex([5, 7, 7, 8, 8, 10],8));


