//Quick Sort
// function QuickSort(array) {
//   if (array.length <= 1) return array;
//   const left = [];
//   const right = [];
//   const pivot = array[0];
//   for (let i = 1; i < array.length; i++) {
//     if (array[i] > pivot) {
//       right.push(array[i]);
//     } else {
//       left.push(array[i]);
//     }
//   }
//   return [...QuickSort(left), pivot, ...QuickSort(right)];
// }

// console.log(QuickSort([9, 8, 13, 15, 14, 17, 1, 2, 6, 25, 26, 26]));

//hybrid Quick Sort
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
//   return array;
// }

// function partition(array, low, high) {
//   const mid = Math.floor((high + low) / 2);
//   if (array[mid] < array[low]) swap(array, low, mid);
//   if (array[high] < array[low]) swap(array, low, high);
//   if (array[high] < array[mid]) swap(array, mid, high);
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
//     j = i-1;
//     temp = array[i];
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

// console.log(
//   hybridQuickSort([55, 2, 6, 8, 3, 4, 66, 88, 99, 101, 1, 5, 6, 9, 8])
// );

//hybrid Quick Sort - practice - II
// function hybridQuickSort(array, low = 0, high = array.length - 1) {
//   if (low < high) {
//     if (high - low < 10) {
//       insertionSort(array, low, high);
//       return array;
//     }
//     const pi = partition(array, low, high);
//     hybridQuickSort(array, low, pi - 1);
//     hybridQuickSort(array, pi + 1, high);
//   }
//   return array;
// }

// function partition(array, low, high) {
//   const mid = Math.floor((high + low) / 2);
//   if (array[mid] < array[low]) swap(array, low, mid);
//   if (array[high] < array[low]) swap(array, low, high);
//   if (array[high] < array[mid]) swap(array, mid, high);
//   swap(array, mid, high);
//   const pivot = array[high];
//   let i = low - 1;
//   for (let j = low; j < high; j++) {
//     if (array[j] <= pivot) {
//       i++;
//       swap(array, i, j);
//     }
//   }
//   swap(array, i + 1, high);
//   return i + 1;
// }

// function insertionSort(array, low, high) {
//   let j, temp;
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

// console.log(
//   hybridQuickSort([9, 8, 7, 6, 5, 4, 14, 10, 18, 15, 13, 11, 10, 10, 10])
// );

//only opitimized Quick Sort

// function QuickSort(array, low = 0, high = array.length - 1) {
//   if (low < high) {
//     const pi = partition(array, low, high);
//     QuickSort(array, low, pi - 1);
//     QuickSort(array, pi + 1, high);
//   }
//   return array;
// }

// function partition(array, low, high) {
//   const mid = Math.floor((high + low) / 2);
//   if (array[mid] < array[low]) swap(array, low, mid);
//   if (array[high] < array[low]) swap(array, low, high);
//   if (array[high] < array[mid]) swap(array, mid, high);
//   swap(array, mid, high);
//   const pivot = array[high];
//   let i = low - 1;
//   for (let j = low; j < high; j++) {
//     if (array[j] <= pivot) {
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

// console.log(
//   QuickSort([5, 6, 1, 2, 6, 8, 8, 10, 15, 25, 25, 12, 13, 11]));

//check the array sorted or not
// function check(array) {
//   for (let i = 1; i < array.length; i++) {
//     if (array[i - 1] > array[i]) {
//       return false;
//     }
//   }
//   return true;
// }
// const a=[1,2,3,4,5,6]
// const b=[1,2,3,6,5]
// console.log(check(a))
// console.log(check(b))

//check the array sorted and rotated
function check(array) {
  let count = 1;
  const len = array.length;
  if (len <= 1) return true;
  for (let i = 1; i < len * 2; i++) {
    if (array[i % len] >= array[(i - 1) % len]) {
      count++;
      if (count === len) return true;
    } else {
      count = 1;
    }
  }
  return false;
}

console.log(check([3, 4, 5, 1, 2]));
console.log(check([1, 2, 3, 4,13]));
