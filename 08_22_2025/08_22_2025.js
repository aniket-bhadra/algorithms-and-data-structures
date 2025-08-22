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

// const a = [27, 25, 68, 68, 99, 334, 55, 4466, 55, 1, 0, 5, 6];
// console.log(mergeSort(a));

//in place

// function mergeSort(array, low = 0, high = array.length - 1) {
//    if (array.length <= 1) return array;
//    const mid = Math.floor((high - low) / 2) + low;
//    const left = mergeSort(array, low, mid);
//    const right = mergeSort(array, mid, high);
//    return merge(left, right);
// }

// console.log(mergeSort(a));

//merge sort in place

// function mergeSort(array, start = 0, end = array.length - 1) {
//   if (start >= end) return array;
//   const mid = Math.floor((start + end) / 2);
//   mergeSort(array, start, mid);
//   mergeSort(array, mid+1, end);
//   merge(array, start, mid, end);
// }

// function merge(array, start, mid, end) {
//   let left = start;
//   let right = mid + 1;

//   if (array[mid] <= array[right]) return;
//   while (left <= mid && right <= end) {
//     if (array[left] <= array[right]) {
//       left++;
//     } else {
//       let value = array[right];
//       let index = right;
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
// const a=[55,54,53,52,51,50]
// mergeSort(a)
// console.log(a)

//practice-II
// function mergeSort(array, s = 0, e = array.length - 1) {
//   if (s >= e) return array;
//   const m = Math.floor((s + e) / 2);
//   mergeSort(array, s, m);
//   mergeSort(array, m + 1, e);
//   merge(array, s, m, e);
// }
// function merge(array, s, m, e) {
//   let currentLeft = s;
//   let currentRight = m + 1;

//   if (array[m] < array[currentLeft]) return;

//   while (currentLeft <= m && currentRight <= e) {
//     if (array[currentLeft] <= array[currentRight]) {
//       currentLeft++;
//     } else {
//       let value = array[currentRight];
//       let index = currentRight;
//       while (index !== currentLeft) {
//         array[index] = array[index - 1];
//         index--;
//       }
//       array[currentLeft] = value;
//       currentLeft++;
//       currentRight++;
//       m++;
//     }
//   }
// }

// const a = [55, 54, 53, 52, 51, 50];
// mergeSort(a);
// console.log(a);

//practice-III

// function mergeSort(array, s = 0, e = array.length - 1) {
//   if (s >= e) return array;
//   const m = Math.floor((s + e) / 2);
//   mergeSort(array, s, m);
//   mergeSort(array, m + 1, e);
//   merge(array, s, m, e);
// }

// function merge(array, s, m, e) {
//   let left = s;
//   let right = m + 1;
//   if (array[m] <= array[right]) {
//     return;
//   }
//   while (left <= m && right <= e) {
//     if (array[left] <= array[right]) {
//       left++;
//     } else {
//       let value = array[right];
//       let i = right;
//       while (i !== left) {
//         array[i] = array[i - 1];
//         i--;
//       }
//       array[left] = value;
//       left++;
//       right++;
//       m++;
//     }
//   }
// }
// const a1=[88,87,89,1,5,6,8]
// mergeSort(a1);
// console.log(a1)

//practice-IV

function mergeSort(array, s = 0, e = array.length - 1) {
  if (s >= e) return array;
  const m = Math.floor((s + e) / 2);
  mergeSort(array, s, m);
  mergeSort(array, m + 1, e);
  merge(array, s, m, e);
}

function merge(array, s, m, e) {
  let left = s;
  let right = m + 1;
  if (array[m] <= array[right]) return;
  while (left <= m && right <= e) {
    if (array[left] <= array[right]) {
      left++;
    } else {
      let value = array[right];
      let index = right;
      while (left !== index) {
        array[index] = array[index - 1];
        index--;
      }
      array[left] = value;
      left++;
      right++;
      m++;
    }
  }
}

const c=[55,88,99,88,66,88,99,44,22,5]
mergeSort(c)
console.log(c)
