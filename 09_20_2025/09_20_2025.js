// //merge sort
// function mergeSort(array) {
//   if (array.length <= 1) return array;
//   const mid = Math.floor(array.length / 2);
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
// const a=[25,24,23,22,21,20]
// console.log(mergeSort(a))

// p2
// function merge(left, right) {
//   let i = 0,
//     j = 0;
//   const result = [];
//   while (i < left.length && j < right.length) {
//     if (left[i] <= right[j]) {
//       result.push(left[i++]);
//     } else {
//       result.push(right[j++]);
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

// const a = [25, 24, 23, 22, 21, 20];
// console.log(mergeSort(a));

//p3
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

// function mergeSort(array) {
//   if (array.length <= 1) return array;
//   const mid = Math.floor(array.length / 2);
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
//       result.push(left[i++]);
//     } else {
//       result.push(right[j++]);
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

// const a = [25, 24, 23, 22, 21, 20];
// console.log(mergeSort(a));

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

// const a=[25,24,23,22,21,20]
// console.log(quickSort(a))
// console.log(a)

//in place quick sort
// function quickSort(array, low = 0, high = array.length - 1) {
//   if (low < high) {
//     if (high - low < 10) {
//       insertionSort(array, low, high);
//       return;
//     }
//     const pi = partition(array, low, high);
//     quickSort(array, low, pi - 1);
//     quickSort(array, pi + 1, high);
//   }
// }
// function partition(array, low, high) {
//   const mid = Math.floor((low + high) / 2);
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

// function swap(array, low, high) {
//   [array[high], array[low]] = [array[low], array[high]];
// }

// function insertionSort(array, low, high) {
//   let j, temp;
//   for (let i = low+1; i <= high; i++) {
//     temp = array[i];
//     j = i-1;
//     while (j >= low && array[j] >= temp) {
//       array[j + 1] = array[j];
//       j--;
//     }
//     array[j + 1] = temp;
//   }
// }

// const a = [25, 24, 23, 22, 21, 20,5,4,32,1,89,64,5];
// console.log(quickSort(a));
// console.log(a);

// function binarySearch(array, target) {
//   let s = 0,
//     e = array.length - 1;
//   while (s <= e) {
//     const mid = Math.floor((s + e) / 2);
//     if (target === array[mid]) return mid;
//     if (target > array[mid]) {
//       s = mid + 1;
//     } else {
//       e = mid - 1;
//     }
//   }
//   return -1;
// }
// const a1=[22,23,24,25,26,27]
// const target=23
// console.log(binarySearch(a1,target))

//in binary search we check is target>mid based on that we eliminate the one half, becuause both half is sorted but in sorted rotated array both half is not sorted so doing 1 check target>mid will not able to elmate one half, beucase 1 half is sorted other half is not,so indentify which half is sorted,how do we know which half is sorted we find the mid and check if the 1st elemnt of the left part<mid ? if yes then left part is sorted and right part gurnated unsorted, if not then left part is not sorted but righ tpart is guanreted sorted becasue no duplciated elelmtents in the array, now we will goes to the sorted part and check hey 1st elment <=target<= lastelemtn -if this true? no then we elimnate this complete half since this half is sorted then if target is not prenset in between that we can eleimate that half, then move to right half and then do the same 1st check themiddle if not found then see which half is sorted,then got that half and see is sorted half 1st elemtn<=target<=last lemtn if true? if not elimante this half if true then eliminate the other half, and then again match is target===mid if not then which part is sorted? then goto that part and check are you exist sorted part 1st elemnt <=target<=last element?

// function binarySearch(array, target) {
//   let s = 0,
//     e = array.length - 1;
//   while (s <= e) {
//     const mid = Math.floor((s + e) / 2);
//     if (target === array[mid]) return mid;
//     if (target > array[mid]) {
//       s = mid + 1;
//     } else {
//       e = mid - 1;
//     }
//   }
//   return -1;
// }
// const a1=[22,23,24,25,26,27]
// const target=278
// console.log(binarySearch(a1,target))

// Search in Rotated Sorted Array
// function search(array, target) {
//   let s = 0,
//     e = array.length - 1;
//   while (s <= e) {
//     const mid = Math.floor((s + e) / 2);
//     if (target === array[mid]) return mid;
//     //which half sorted?
//     if (array[s] <= array[mid]) {
//       //either this half is sorted
//       if (array[s] <= target && target <= array[mid]) {
//         e = mid - 1;
//       } else {
//         s = mid + 1;
//       }
//     } else {
//       //or this half is sorted
//       if (array[mid] <= target && target <= array[e]) {
//         s = mid + 1;
//       } else {
//         e = mid - 1;
//       }
//     }
//   }
//   return -1;
// }
// const nums = [4,5,6,7,0,1,2], target = 25
// console.log(search(nums,target))
// In binary search with a sorted array, we check if target == mid, and if not, we use target > mid to eliminate one half because both halves are sorted. But in a sorted rotated array, both halves are NOT sorted, so simply checking target > mid won't work to eliminate one half because one half is sorted and the other is unsorted.
// So we identify which half is sorted by checking: if array[start] <= array[mid], then the left half is sorted and the right half is guaranteed unsorted (since no duplicates exist). If not, then the left half is unsorted but the right half is guaranteed sorted.
// Once we know which half is sorted, we go to the sorted half and check: is first_element <= target <= last_element? If true, we eliminate the other (unsorted) half and search in this sorted half. If false, we eliminate this sorted half and search in the unsorted half. We repeat this process: check if target == mid, if not, identify which half is sorted, then check if target exists in the sorted half's range.

//p2
// function search(array, target) {
//   let s = 0,
//     e = array.length - 1;
//   while (s <= e) {
//     const mid = Math.floor((s + e) / 2);
//     if (target === array[mid]) return mid;
//     //which half is sorted
//     if (array[s] <= array[mid]) {
//       //this half is sorted
//       if (array[s] <= target && target <= array[mid]) {
//         e = mid - 1;
//       } else {
//         s = mid + 1;
//       }
//     } else {
//       //this half is sorted
//       if (array[mid] <= target && target <= array[high]) {
//         s = mid + 1;
//       } else {
//         e = m - 1;
//       }
//     }
//   }
//   return -1;
// }
// const nums = [4, 5, 6, 7, 0, 1, 2],
//   target = 3;

// console.log(search(nums, target));
// const nums2=[1] ,target2=0
// console.log(search(nums2,target2))

//p3
function search(array, target) {
  let s = 0,
    e = array.length - 1;
  while (s <= e) {
    const mid = Math.floor((s + e) / 2);
    if (target === array[mid]) return mid;
    //which half is sorted
    if (array[s] <= array[mid]) {
      //this half is sorted
      if (array[s] <= target && target <= array[mid]) {
        e = mid - 1;
      } else {
        s = mid + 1;
      }
    } else {
      //this half is sorted
      if (array[mid] <= target && target <= array[high]) {
        s = mid + 1;
      } else {
        e = mid - 1;
      }
    }
  }
  return -1;
}

const nums = [4, 5, 6, 7, 0, 1, 2],
  target = 0;

console.log(search(nums, target));
const nums2=[1] ,target2=0
console.log(search(nums2,target2))