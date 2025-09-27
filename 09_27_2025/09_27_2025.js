// //quick sort

// function quickSort(array) {
//   if (array.length <= 1) return array;
//   const pivot = array[0];
//   const left = [];
//   const right = [];
//   for (let i = 1; i < array.length; i++) {
//     if (pivot > array[i]) {
//       left.push(array[i]);
//     } else {
//       right.push(array[i]);
//     }
//   }
//   return [...quickSort(left), pivot, ...quickSort(right)];
// }
// const a = [5, 1, 8, 3, 6, 2, 7, 4];

// console.log(quickSort(a));
// // console.log(a)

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

// console.log(mergeSort(a))

// console.log(a)

//quick sort -p2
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

// const a = [5, 1, 8, 3, 6, 2, 7, 4];
// console.log(quickSort(a));
// console.log(a);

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
const a = [8, 7, 6, 5, 4, 3, 2, 1, 15, 16, 17, 18, 19, 20];
// console.log(quickSort(a));
// console.log(a);

//in place
function quickSort(array, low = 0, high = array.length - 1) {
  if (low < high) {
    const pi = partition(array, low, high);
    quickSort(array, low, pi - 1);
    quickSort(array, pi + 1, high);
  }
}

function partition(array, low, high) {
  const mid = ((low + high) / 2) | 0;
  if (array[low] > array[mid]) swap(array, low, mid);
  if (array[high] > array[low]) swap(array, low, high);
  if (array[mid] > array[high]) swap(array, mid, high);
  swap(array, mid, high);
  const pivot = array[high];
  let i = low - 1;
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
console.log(quickSort(a))
console.log(a)

//hybrid sort

function hybridSort(array, low = 0, high = array.length - 1) {
  if (low < high) {
    if (high - low < 10) {
      insertionSort(array, low, high);
      return;
    }
    const pi = partition(array, low, high);
    hybridSort(array, low, pi - 1);
    hybridSort(array, pi + 1, high);
  }
}
function partition(array, low, high) {
  const mid = ((low + high) / 2) | 0;
  if (array[low] > array[mid]) swap(array, low, mid);
  if (array[low] > array[high]) swap(array, low, high);
  if (array[mid] > array[high]) swap(array, mid, high);
  swap(array, mid, high);
  const pivot = array[high];
  let i = low - 1;
  for (let j = low; j < high; j++) {
    if (array[j] < pivot) {
      i++;
      swap(array, i, j);
    }
  }
  swap(array, i + 1, high);
  return i + 1;
}
function insertionSort(array, low, high) {
  let temp, j;
  for (let i = low + 1; i <= high; i++) {
    temp = array[i];
    j = i - 1;
    while (j >= low && array[j] > temp) {
      array[j + 1] = array[j];
      j--;
    }
    array[j + 1] = temp;
  }
}
function swap(array, low, high) {
  [array[high], array[low]] = [array[low], array[high]];
}
const a1 = [20, 19, 18, 17, 16, 15, 14, 13, 121, 11, 10, 9, 8, 7, 6];
console.log(hybridSort(a1));
console.log(a1);
