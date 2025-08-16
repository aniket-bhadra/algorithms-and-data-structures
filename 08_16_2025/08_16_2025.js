//divide the array into 2 parts
//get both parts sorted via recursion
//merge two sorted parts

// const a=[5,6,8]
// console.log([...a.slice(a.length)])
// console.log(a.slice(a.length))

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
// console.log(merge([8, 9, 7], [5, 6, 66]));

// function merge(left, right) {
//   let i = 0,
//     j = 0,
//     result = [];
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

// console.log(merge([5, 66, 999], [1, 7, 9]));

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
// const a=[55,56,57,54,53,52,12]
// console.log(mergeSort(a))

//merge sort--practice

// function merge(left, right) {
//   const result = [];
//   let i = 0,
//   j = 0;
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

// const a1=[55,56,57,54,53,52,12]
// console.log(mergeSort(a1))
// console.log(a1)

//merge sort practice once more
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

function mergeSort(arr) {
  if (arr.length <= 1) return arr;
  const mid = Math.floor(arr.length / 2);
  const left = mergeSort(arr.slice(0, mid));
  const right = mergeSort(arr.slice(mid));
  return merge(left, right);
}

const a2=[89,102,65,77,881000,55,66]
console.log(mergeSort(a2))


//we have taken array dividing into 2 pieces and recursively keeps calling with those parts and keeps dividing, inside the fn if arr.length <=1 we return the array, if inside the fn array.length >1 then we pass the left,right to merge and return whatever merge result meaning if arr.length>1 then we sort the array and merge then return from each recursive call