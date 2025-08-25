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
const a = [54, 53, 52, 5555, 6, 1, 2, 9, 9, 9];
// bubbleSort(a)
// console.log(a)

//selection sort
// function selectionSort(array) {
//   let tempIndex;
//   for (let i = 0; i <= array.length - 1; i++) {
//     tempIndex = i;
//     for (let j = i + 1; j <= array.length - 1; j++) {
//       if (array[tempIndex] > array[j]) {
//         tempIndex = j;
//       }
//     }
//     if (tempIndex !== i) {
//       let temp = array[tempIndex];
//       array[tempIndex] = array[i];
//       array[i] = temp;
//     }
//   }
// }

// selectionSort(a);
// console.log(a)

//selection sort- practice-II
// function selectionSort(array) {
//   let min;
//   for (let i = 0; i <= array.length - 1; i++) {
//     min = i;
//     for (let j = i + 1; j <= array.length - 1; j++) {
//       if (array[min] > array[j]) {
//         min = j;
//       }
//     }
//     if (min !== i) {
//       let temp = array[min];
//       array[min] = array[i];
//       array[i] = temp;
//     }
//   }
// }
// selectionSort(a)
// console.log(a)

//insertion sort
// function insertionSort(array) {
//   let temp, j;
//   for (let i = 1; i <= array.length - 1; i++) {
//     temp = array[i];
//     j = i - 1;
//     while (array[j] > temp && j >= 0) {
//       array[j + 1] = array[j];
//       j--;
//     }
//     array[i - 1] = temp;
//   }
// }
// insertionSort(a);
// console.log(a);

//insertion sort practice-II
// function insertionSort(array) {
//   let temp, j;
//   for (let i = 0; i <= array.length-1; i++) {
//     temp = array[i];
//     j = i - 1;
//     while (j >= 0 && array[j] > temp) {
//       array[j + 1] = array[j];
//       j--;
//     }
//     array[j + 1] = temp;
//   }
// }
// insertionSort(a)
// console.log(a)

//quick sort
// function QuickSort(array) {
//   if (array.length <= 1) return array;
//   let pivot = array[0];
//   const left = [];
//   const right = [];
//   for (let i = 1; i <= array.length - 1; i++) {
//     if (pivot > array[i]) {
//       left.push(array[i]);
//     } else {
//       right.push(array[i]);
//     }
//   }
//   return [...QuickSort(left), pivot, ...QuickSort(right)];
// }
// console.log(QuickSort(a));

//Quick sort --practice=II

// function quickSort(array) {
//   if (array.length <= 1) return array;
//   const pivot = array[0];
//   const left = [];
//   const right = [];
//   for (let i = 1; i <= array.length - 1; i++) {
//     if (pivot > array[i]) {
//       left.push(array[i]);
//     } else {
//       right.push(array[i]);
//     }
//   }
//   return [...quickSort(left), pivot, ...quickSort(right)];
// }

// console.log(quickSort(a))

//optimized quickSort-wrong
// function quickSort(array, low = 0, high = array.length - 1) {
//   if (low < high) {
//     const mid = Math.floor((low + high) / 2);
//     const pi = partition(array, low, mid, high);
//     quickSort(array, low, mid);
//     quickSort(array, mid + 1, high);
//   }
//   return array;
// }
// function partition(array, low, mid, high) {
//   if (array[low] > array[mid]) swap(array, low, mid);
//   if (array[low] > array[high]) swap(array, low, high);
//   if (array[mid] > array[high]) swap(array, mid, high);
//   swap(array, mid, high);
//   let i = low - 1;
//   const pivot = array[high];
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
// quickSort(a)
// console.log(a)

//optimized quick sort-II--wrong
// function quickSort(array, left = 0, high = array.length - 1) {
//   if (left < high) {
//     const mid = Math.floor((left + high) / 2);
//     const pi = partition(array, left, mid, high);
//     quickSort(array, left, pi - 1);
//     quickSort(array, pi + 1, high);
//   }
//   return array;
// }

// function partition(array, left, mid, right) {
//   if (array[left] > array[mid]) swap(array, left, mid);
//   if (array[left] > array[right]) swap(array, left, right);
//   if (array[mid] > array[right]) swap(array, mid, right);
//   swap(array, mid, right);
//   const pivot = array[right];
//   let i = left - 1;
//   for (let j = left; j < right; j++) {
//     if (array[j] < pivot) {
//       i++;
//       swap(array, i, j);
//     }
//   }
//   swap(array, i + 1, right);
//   return i + 1;
// }

// function swap(array, i, j) {
//   [array[j], array[i]] = [array[i], array[j]];
// }
// quickSort(a)
// console.log(a)

// //optimized quick sort--corrected
// function quickSort(array, low = 0, high = array.length - 1) {
//   if (low < high) {
//     const pi = partition(array, low, high);
//     quickSort(array, low, pi - 1);
//     quickSort(array, pi + 1, high);
//   }
//   return array;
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
// function swap(array, low, high) {
//   [array[high], array[low]] = [array[low], array[high]];
// }

//optimized with insertion sort

// function quickSort(array, low = 0, high = array.length - 1) {
//   if (low < high) {
//     if (high - low < 10) {
//       insertionSort(array, low, high);
//     }
//     const pi = partition(array, low, high);
//     quickSort(array, low, pi - 1);
//     quickSort(array, pi + 1, high);
//   }
//   return array;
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
// function swap(array, low, high) {
//   [array[high], array[low]] = [array[low], array[high]];
// }

// function insertionSort(array, low, high) {
//   let temp, j;
//   for (let i = low; i <= high; i++) {
//     temp = array[i];
//     j = i- 1;
//     while (j >= low && array[j] > temp) {
//       array[j + 1] = array[j];
//       j--;
//     }
//     array[j + 1] = temp;
//   }
// }

// quickSort(a)
// console.log(a)

//optimized quick sort with insertion sort practice-II

// function quickSort(array, low = 0, high = array.length - 1) {
//   if (low < high) {
//     if (high - low < 10) {
//       insertionSort(array, low, high);
//     }else{

//        const pi = partition(array, low, high);
//        quickSort(array, low, pi - 1);
//        quickSort(array, pi + 1, high);
//     }
//   }
//   return array;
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

// function swap(array, low, high) {
//   [array[high], array[low]] = [array[low], array[high]];
// }

// function insertionSort(array, low, high) {
//   let j, temp;
//   for (let i = low; i <= high; i++) {
//     temp = array[i];
//     j = i - 1;
//     while (j >= low && array[j] > temp) {
//       array[j + 1] = array[j];
//       j--;
//     }
//     array[j + 1] = temp;
//   }
// }

// quickSort(a)
// console.log(a)

// function quickSort(array, low = 0, high = array.length - 1) {
//   if (low < high) {
//     if (high - low < 10) {
//       insertionSort(array, low, high);
//     } else {
//       const pi = partition(array, low, high);
//       quickSort(array, low, pi - 1);
//       quickSort(array, pi + 1, high);
//     }
//   }
//   return array;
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

// function swap(array, low, high) {
//   [array[high], array[low]] = [array[low], array[high]];
// }

// function insertionSort(array, low, high) {
//   let temp, j;
//   for (let i = low; i <= high; i++) {
//     temp = array[i];
//     j = i - 1;
//     while (j >= low && array[j] > temp) {
//       array[j + 1] = array[j];
//       j--;
//     }
//     array[j + 1] = temp;
//   }
// }

// quickSort(a);
// console.log(a)

//merge sort
// function merge(left, right) {
//   const result = [];
//   let i = 0,
//     j = 0;
//   while (i < left.length && j < right.length) {
//     if (left[i] <= right[j]) {
//       result.push(left[i]);
//       i++;
//     } else {
//       result.push(right[j]);
//       j++;
//     }
//   }
//   return [...result, ...left.slice(i), ...right.slice(j)];
// }

// function mergeSort(array) {
//   if (array.length <= 1) return array;
//   const mid = Math.floor(array.length / 2);
//   const left = mergeSort(array.slice(0, mid));
//   const right = mergeSort(array.slice(mid));
//   return merge(left, right);
// }

// console.log(mergeSort(a))

//in place

function mergeSort(array, low = 0, high = array.length - 1) {
  if (low >= high) return array;
  const mid = Math.floor((low + high) / 2);
  mergeSort(array, low, mid);
  mergeSort(array, mid + 1, high);
  merge(array, low, mid, high);
}
function merge(array, low, mid, high) {
  let left = low;
  let right = mid + 1;
  if (array[mid] < array[right]) return;

  while (left <= mid && right <= high) {
    if (array[left] < array[right]) {
      left++;
    } else {
      let value = array[right];
      let index = right;
      while (index !== left) {
        array[index] = array[index - 1];
        index--;
      }
      array[left] = value;
      left++;
      right++;
      mid++;
    }
  }
}
const b = [55, 58, 6, 4, 5, 2, 1];
console.log(mergeSort(b));
console.log(b);
