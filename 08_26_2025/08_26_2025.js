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
const o=[1,5,6,88,4,2,2,6,8,10]
// console.log(mergeSort(o))

//in place merge sort

function mergeSort(array, low = 0, high = array.length - 1) {
  if (low >= high) return array;
  const m = Math.floor((low + high) / 2);
  mergeSort(array, low, m);
  mergeSort(array, m + 1, high);
  merge(array, low, m, high);
}
function merge(array, low, mid, high) {
  let left = low;
  let right = mid + 1;
  if (array[mid] < array[right]) {
    return;
  }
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

mergeSort(o)
console.log(o)
