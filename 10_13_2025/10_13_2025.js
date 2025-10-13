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

// const a=[9,8,7,6,5,4,3,2,1]
// console.log(mergeSort(a))
// console.log(a)

//p2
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

// const a = [9, 8, 7, 6, 5, 4, 3, 2, 1];
// console.log(mergeSort(a));
// console.log(a);

//in place
// function mergeSort(array, low = 0, high = array.length - 1) {
//   if (low < high) {
//     const mid = ((low + high) / 2) | 0;
//     mergeSort(array, low, mid);
//     mergeSort(array, mid + 1, high);
//     merge(array, low, mid, high);
//   }
// }

// function merge(array, low, mid, high) {
//   let left = low;
//   let right = mid + 1;
//   if (array[mid] <= array[mid + 1]) return;
//   while (left <= mid && right <= high) {
//     if (array[left] <= array[right]) {
//       left++;
//     } else {
//       let index = right;
//       let value = array[right];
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

// const a = [9, 8, 7, 6, 5, 4, 3, 2, 1];
// console.log(mergeSort(a));
// console.log(a);

//in place merge p2

// function mergeSort(array, low = 0, high = array.length - 1) {
//   if (low < high) {
//     const mid = ((low + high) / 2) | 0;
//     mergeSort(array, low, mid);
//     mergeSort(array, mid + 1, high);
//     merge(array, low, mid, high);
//   }
// }

// function merge(array, low, mid, high) {
//   let left = low;
//   let right = mid + 1;
//   if (array[mid] <= array[mid + 1]) return array;
//   while (left <= mid && right <= high) {
//     if (array[left] <= array[right]) {
//       left++;
//     } else {
//       let rIndex = right;
//       let rValue = array[right];
//       while (left !== rIndex) {
//         array[rIndex] = array[rIndex - 1];
//         rIndex--;
//       }
//       array[left] = rValue;
//       left++;
//       mid++;
//       right++;
//     }
//   }
// }

// const a = [9, 8, 7, 6, 5, 4, 3, 2, 1];
// console.log(mergeSort(a));
// console.log(a);

//p3
// function mergeSort(array, left = 0, right = array.length - 1) {
//   if (left < right) {
//     const mid = ((left + right) / 2) | 0;
//     mergeSort(array, left, mid);
//     mergeSort(array, mid + 1, right);
//     merge(array, left, mid, right);
//   }
// }

// function merge(array, low, mid, high) {
//   let left = low;
//   let right = mid + 1;
//   if (array[mid] <= array[mid + 1]) return array;
//   while (left <= mid && right <= high) {
//     if (array[low] <= array[high]) {
//       left++;
//     } else {
//       let rIndex = right;
//       let rValue = array[right];
//       while (rIndex !== left) {
//         array[rIndex] = array[rIndex - 1];
//         rIndex--;
//       }
//       array[left] = rValue;
//       left++;
//       mid++;
//       right++;
//     }
//   }
// }

// const a = [9, 8, 7, 6, 5, 4, 3, 2, 1];
// console.log(mergeSort(a));
// console.log(a);

// p4

// function mergeSort(array, low = 0, high = array.length - 1) {
//   if (low < high) {
//     const mid = ((low + high) / 2) | 0;
//     mergeSort(array, low, mid);
//     mergeSort(array, mid + 1, high);
//     merge(array, low, mid, high);
//   }
// }

// function merge(array, low, mid, high) {
//   let left = low;
//   let right = mid + 1;
//   if (array[mid] <= array[mid + 1]) return;
//   while (left <= mid && right <= high) {
//     if (array[left] <= array[right]) {
//       left++;
//     } else {
//       rIndex = right;
//       rValue = array[right];

//       while (left !== rIndex) {
//         array[rIndex] = array[rIndex - 1];
//         rIndex--;
//       }
//       array[left] = rValue;
//       left++;
//       mid++;
//       right++;
//     }
//   }
// }

// const a = [9, 8, 7, 6, 5, 4, 3, 2, 1];
// console.log(mergeSort(a));
// console.log(a);

//p5
// function mergeSort(array, low = 0, high = array.length - 1) {
//   if (low < high) {
//     const mid = ((low + high) / 2) | 0;
//     mergeSort(array, low, mid);
//     mergeSort(array, mid + 1, high);
//     merge(array, low, mid, high);
//   }
// }
// function merge(array, low, mid, high) {
//   let left = low;
//   let right = mid + 1;
//   if (array[mid] <= array[mid + 1]) return;
//   while (left <= mid && right <= high) {
//     if (array[left] <= array[right]) {
//       left++;
//     } else {
//       let index = right;
//       let value = array[right];
//       while (index !== left) {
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

// const a = [9, 8, 7, 6, 5, 4, 3, 2, 1];
// console.log(mergeSort(a));
// console.log(a);

//p6

// function mergeSort(array, low = 0, high = array.length - 1) {
//   if (low < high) {
//     const mid = ((low + high) / 2) | 0;
//     mergeSort(array, low, mid);
//     mergeSort(array, mid + 1, high);
//     merge(array, low, mid, high);
//   }
// }

// function merge(array, low, mid, high) {
//   let left = low;
//   let right = mid + 1;
//   if (array[mid] <= array[mid + 1]) return;
//   while (left <= mid && right <= high) {
//     if (array[left] <= array[right]) {
//       left++;
//     } else {
//       let rIndex = right;
//       let rValue = array[right];
//       while (rIndex !== left) {
//         array[rIndex] = array[rIndex - 1];
//         rIndex--;
//       }
//       array[left] = rValue;
//       left++;
//       mid++;
//       right++;
//     }
//   }
// }

// const a = [9, 8, 7, 6, 5, 4, 3, 2, 1];
// console.log(mergeSort(a));
// console.log(a);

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

// const a = [9, 8, 7, 6, 5, 4, 3, 2, 1];
// console.log(quickSort(a));
// console.log(a);

// function mergeSort(array, low = 0, high = array.length - 1) {
//   if (low < high) {
//     const mid = ((low + high) / 2) | 0;
//     mergeSort(array, low, mid);
//     mergeSort(array, mid + 1, high);
//     merge(array, low, mid, high);
//   }
// }

// function merge(array, low, mid, high) {
//   let left = low;
//   let right = mid + 1;
//   if (array[mid] <= array[mid + 1]) return;
//   while (left <= mid && right <= high) {
//     if (array[left] <= array[right]) {
//       left++;
//     } else {
//       let rIndex = right;
//       let rValue = array[right];
//       while (rIndex !== left) {
//         array[rIndex] = array[rIndex - 1];
//         rIndex--;
//       }
//       array[left] = rValue;
//       left++;
//       mid++;
//       right++;
//     }
//   }
// }
// const b=[9,8,7,6,5,43,2,66,881,1]
// console.log(mergeSort(b))
// console.log(b)

function quickSort(array) {
  if (array.length <= 1) return array;
  const left = [];
  const right = [];
  const pivot = array[0];
  for (let i = 1; i < array.length; i++) {
    if (array[i] < pivot) {
      left.push(array[i]);
    } else {
      right.push(array[i]);
    }
  }
  return [...quickSort(left), pivot, ...quickSort(right)];
}

// const b = [9, 8, 7, 6, 5, 43, 2, 66, 881, 1];
// console.log(quickSort(b));
// console.log(b);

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
    if (left[i] <= right[j]) {
      result.push(left[i]);
      i++;
    } else {
      result.push(right[j]);
      j++;
    }
  }
  return [...result, ...left.slice(i), ...right.slice(j)];
}

const b = [9, 8, 7, 6, 5, 43, 2, 66, 881, 1];
console.log(mergeSort(b));
console.log(b);
