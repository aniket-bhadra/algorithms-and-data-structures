//search in sorted and rotated array
// function search(array, target) {
//   let s = 0,
//     e = array.length - 1;
//   while (s <= e) {
//     const mid = Math.floor((s + e) / 2);
//     if (target === array[mid]) return mid;
//     if (array[s] <= array[mid]) {
//       //this part is sorted
//       if (array[s] <= target && target <= array[mid]) {
//         e = mid - 1;
//       } else {
//         s = mid + 1;
//       }
//     } else {
//       //or this part is sorted
//       if (array[mid] <= target && target <= array[e]) {
//         s = mid + 1;
//       } else {
//         e = mid - 1;
//       }
//     }
//   }
//   return -1;
// }

// console.log(search([4,5,6,7,0,1,2],88))

// Search in Rotated Sorted Array II
// function search(array, target) {
//   let s = 0,
//     e = array.length - 1;
//   while (s <= e) {
//     const mid = Math.floor((s + e) / 2);
//     if (target === array[mid]) return true;
//     if (array[s] === array[mid] && array[mid] === array[e]) {
//       s++, e--;
//       continue;
//     }
//     if (array[s] <= array[mid]) {
//       //this part sorted
//       if (array[s] <= target && target <= array[mid]) {
//         e = mid - 1;
//       } else {
//         s = mid + 1;
//       }
//     } else {
//       //this part sorted
//       if (array[mid] <= target && target <= array[e]) {
//         s = mid + 1;
//       } else {
//         e = mid - 1;
//       }
//     }
//   }
//   return false;
// }
// const nums = [2, 5, 6, 0, 0, 1, 2],
//   target = 0;
// console.log(search(nums, target));

// const nums2 = [2, 5, 6, 0, 0, 1, 2],
//   target2 = 3;
// console.log(search(nums2, target2));

// find the peak element -time O(n)
// function peakElement(array) {
//   let peakIndex;
//   for (let i = 1; i < array.length; i++) {
//     if (
//       (i === 0 || array[i] > array[i - 1]) &&
//       (i === array.length - 1 || array[i] > array[i + 1])
//     ) {
//       peakIndex = i;
//       return peakIndex;
//     }
//   }
//   return 0;
// }
// console.log(peakElement([1, 2, 3, 1]));
// console.log(peakElement([1, 2, 1, 3, 5, 6, 4]));
// console.log(peakElement([1,2]))

//time o(logn)

// function peakElement(array) {
//   let s = 0,
//     e = array.length - 1;
//   while (s <= e) {
//     const mid = Math.floor((s + e) / 2);
//     if (array[mid] > array[mid + 1] && array[mid] > array[mid - 1]) {
//       return mid;
//     }else{

//     }
//   }
// }
