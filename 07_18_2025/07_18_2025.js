// //hybrid quick sort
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
//     temp = array[i];
//     j = i - 1;
//     while (j >= low && temp < array[j]) {
//       array[j + 1] = array[j];
//       j--;
//     }
//     array[j + 1] = temp;
//   }
// }

// function swap(array, low, high) {
//   [array[high], array[low]] = [array[low], array[high]];
// }

// const a=[4,8,1,5,9,3,2,11,15,17,18,25,16,14,85]
// console.log(hybridQuickSort(a))
// console.log(a)

//practice once more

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
//   if (array[high] < array[mid]) swap(array, high, mid);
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

// const b = [14, 119, 27, 2, 5, 7, 9, 10, 11, 35, 0, 89, 99, 99, 88];
// console.log(hybridQuickSort(b));
// // console.log(b);
// const c=[9,8,7,6,5]
// insertionSort(c,0,c.length-1)
// console.log(c)

//check if the array sorted or not
// function checking(array) {
//   for (let i = 0; i < array.length-1; i++) {
//     if (array[i] > array[i + 1]) {
//       return false;
//     }
//   }
//   return true;
// }

// console.log(checking([1,2,3,4,5,6,6,7,6]));

//check if the array is sorted and rotated

// function check(array) {
//   let count = 1;
//   const len = array.length;
//   if (len === 1) return true;
//   for (let i = 1; i < len * 2; i++) {
//     if (array[(i - 1) % len] <= array[i % len]) {
//       count++;
//     if (count === len) return true;
//     } else {
//       count = 1;
//     }
//   }
//   return false;
// }

//practice - II

function check(array) {
  const len = array.length;
  let count = 1;
  for (let i = 1; i < len * 2; i++) {
    if (array[(i - 1) % len] <= array[i % len]) {
      count++;
      if (count === len) return true;
    } else {
      count = 1;
    }
  }
  return false;
}
console.log(check([2, 1, 3, 4]));
console.log(check([3, 4, 5, 1, 2]));

