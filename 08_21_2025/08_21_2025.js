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
//   const m = Math.floor(array.length / 2);
//   const left = mergeSort(array.slice(0, m));
//   const right = mergeSort(array.slice(m));
//   return merge(left, right);
// }

// const a=[65,68,99,758,1,5,68,99,88]
// console.log(mergeSort(a))

// merge sort -p-2
function merge(left, right) {
  const result = [];
  let i = 0,
    j = 0;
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

function mergeSort(array) {
  if (array.length <= 1) return array;
  const m = Math.floor(array.length / 2);
  const left = mergeSort(array.slice(0, m));
  const right = mergeSort(array.slice(m));
  return merge(left, right);
}
const b=[88,98,67,55,99,11,54,1,2,35,6]
console.log(mergeSort(b))
