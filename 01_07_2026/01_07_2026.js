// bubble sort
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
const a = [5, 4, 3, 2, 1];
// bubbleSort(array);
// console.log(array);

//selection sort
// function selectionSort(array) {
//   let tempIndex;
//   for (let i = 0; i < array.length; i++) {
//     tempIndex = i;
//     for (let j = i + 1; j < array.length; j++) {
//       if (array[tempIndex] > array[j]) {
//         tempIndex = j;
//       }
//     }
//     if (i !== tempIndex) {
//       let temp = array[tempIndex];
//       array[tempIndex] = array[i];
//       array[i] = temp;
//     }
//   }
// }
// selectionSort(array);
// console.log(array);

///insertion sort
// function insertionSort(array) {
//   let temp, j;
//   for (let i = 1; i < array.length; i++) {
//     temp = array[i];
//     j = i - 1;
//     while (j >= 0 && array[j] > temp) {
//       array[j+1] = array[j];
//       j--;
//     }
//     array[j + 1] = temp;
//   }
// }
// insertionSort(a)
// console.log(a)

//practice-II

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
// insertionSort(a)
// console.log(a)

//quick sort
// function quickSort(array) {
//   if (array.length <= 1) return array;
//   let pivot = array[0];
//   const left = [];
//   const right = [];
//   for (let i = 1; i < array.length; i++) {
//     if (array[i] <= pivot) {
//       left.push(array[i]);
//     } else {
//       right.push(array[i]);
//     }
//   }
//   return [...quickSort(left), pivot, ...quickSort(right)];
// }
// quickSort(a)
// console.log(a)

// console.log(quickSort(a))

// practice-II

// function quickSort(array) {
//   if (array.length <= 1) return array;
//   const pivot = array[0];
//   const left = [];
//   const right = [];
//   for (let i = 1; i < array.length; i++) {
//     if (array[i] <= pivot) {
//       left.push(array[i]);
//     } else {
//       right.push(array[j]);
//     }
//   }
//   return [...quickSort(left), pivot, ...quickSort(right)];
// }
// console.log(quickSort(a))

//in place quick sort
// function inplaceQuickSort(array, low = 0, high = array.length - 1) {
//   if (low < high) {
//     const pi = partition(array, low, high);
//     inplaceQuickSort(array, low, pi - 1);
//     inplaceQuickSort(array, pi + 1, high);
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
// function swap(array, low, high) {
//   [array[low], array[high]] = [array[high], array[low]];
// }
// inplaceQuickSort(a);
// console.log(a)

//practice-II

// function quickSort(array, low = 0, high = array.length - 1) {
//   if (low < high) {
//     const pi = partition(array, low, high);
//     quickSort(array, low, pi - 1);
//     quickSort(array, pi + 1, high);
//   }
//   return array;
// }

// function partition(array, low, high) {
//   const mid = ((high + low) / 2) | 0;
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
//   [array[low], array[high]] = [array[high], array[low]];
// }

// console.log(quickSort(a));
// console.log(a);

//p-3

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
//   [array[low], array[high]] = [array[high], array[low]];
// }

// console.log(quickSort(a))
// console.log(a)

//merge sort

//sorted merge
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

// console.log(merge([5, 6, 7], [1, 2, 3]));

// function mergeSort(array) {
//   if (array.length <= 1) return array;
//   const mid = (array.length / 2) | 0;
//   const left = mergeSort(array.slice(0, mid));
//   const right = mergeSort(array.slice(mid));
//   return merge(left, right);
// }

// console.log(mergeSort(a));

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
//     if (left[i] < right[j]) {
//       result.push(left[i]);
//       i++;
//     } else {
//       result.push(right[j]);
//       j++;
//     }
//   }
//   return [...result, ...left.slice(i), ...right.slice(j)];
// }

// console.log(mergeSort(a))

//p3

// function merge(left, right) {
//   const result = [];
//   let i = 0,
//     j = 0;
//   while (i < left.length && j < right.length) {
//     if (left[i] < right[j]) {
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
//   const mid = (array.length / 2) | 0;
//   const left = mergeSort(array.slice(0, mid));
//   const right = mergeSort(array.slice(mid));
//   return merge(left, right);
// }

// console.log(mergeSort(a))


// p4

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
    if (left[i] < right[j]) {
      result.push(left[i]);
      i++;
    } else {
      result.push(right[j]);
      j++;
    }
  }
  return [...result, ...left.slice(i), ...right.slice(j)];
}

console.log(mergeSort(a));
