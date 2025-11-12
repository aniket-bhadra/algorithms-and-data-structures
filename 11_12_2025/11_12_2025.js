//quick sort
// function quickSort(array) {
//   if (array.length <= 1) return array;
//   const left = [];
//   const right = [];
//   const pivot = array[0];
//   for (let i = 1; i < array.length; i++) {
//     if (array[i] < pivot) {
//       left.push(array[i]);
//     } else {
//       right.push(array[i]);
//     }
//   }
//   return [...quickSort(left), pivot, ...quickSort(right)];
// }
// const a=[2,8,999,55,12,6,8,14,10,69,]
// console.log(quickSort(a))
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

// const a=[25,24,23,2,10,54,7,69,1,5,7,8]
// console.log(quickSort(a))
// console.log(a)

//hybrid sort
// function hybridSort(array, low = 0, high = array.length - 1) {
//   if (low < high) {
//     if (high - low < 10) {
//       insertionSort(array, low, high);
//       return;
//     }
//     const pi = partition(array, low, high);
//     hybridSort(array, low, pi - 1);
//     hybridSort(array, pi + 1, high);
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
//   for (let i = low + 1; i <= high; i++) {
//     temp = array[i];
//     j = i - 1;
//     while (j >= low && array[j] > temp) {
//       array[j + 1] = array[j];
//       j--;
//     }
//     array[j + 1] = temp;
//   }
// }
// function swap(array, low, high) {
//   [array[high], array[low]] = [array[low], array[high]];
// }

// const a=[25,24,23,2,10,54,978,69,1,5,7,8,9,5,77,66]
// hybridSort(a)
// console.log(a)

// //merge sort
// function mergeSort(array) {
//   const mid = (array.length / 2) | 0;
//   const left = mergeSort(array.slice(low, mid));
//   const right= mergeSort(array.slice(mid));

// }
