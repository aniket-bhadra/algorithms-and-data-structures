//implement lower bound
//1st index where array[i]>=target

// function lowerBound(array, target) {
//   let ans = array.length;
//   let s = 0,
//     e = array.length - 1;
//   while (s <= e) {
//     const mid = ((s + e) / 2) | 0;
//     if (array[mid] >= target) {
//       // ans = mid;
//       e = mid - 1;
//     } else {
//       s = mid + 1;
//     }
//   }
//   return s;
// }
// console.log(lowerBound([1, 2, 3, 3, 7, 8, 9, 9, 9, 11], 8));

//p2 with recursion

// function lowerBound(
//   array,
//   target,
//   s = 0,
//   e = array.length - 1,
//   ans = array.length
// ) {
//   if (s > e) return ans;
//   const mid = ((s + e) / 2) | 0;
//   if (array[mid] >= target) {
//     ans = mid;
//     return lowerBound(array, target, s, mid - 1, ans);
//   } else {
//     return lowerBound(array, target, mid + 1, e, ans);
//   }
// }

// console.log(lowerBound([1, 2, 3, 3, 7, 8, 9, 9, 9, 11], 8));

//upper bound
// function upperBound(array, target) {
//   let ans = array.length;
//   let s = 0;
//   e = array.length - 1;
//   while (s <= e) {
//     const mid = ((s + e) / 2) | 0;
//     if (array[mid] > target) {
//       ans = mid;
//       e = mid - 1;
//     } else {
//       s = mid + 1;
//     }
//   }
//   return s;
// }
// console.log(upperBound([1, 2, 3, 3, 7, 8, 9, 9, 9, 11], 5));

//Search Insert Position
// function searchInsertPostion(array, target) {
//   let s = 0,
//     e = array.length - 1;
//   let ans = -1;
//   while (s <= e) {
//     const mid = ((s + e) / 2) | 0;
//     if (array[mid]>=target) {
//       ans = mid;
//       e=mid-1;
//     } else {
//       s=mid+1;
//     }
//   }
//   return ans;
// }
// console.log(searchInsertPostion( [1,3,5,6],2))

//p2
// Search Insert Position
// function searchInsert(array, target) {
//   let s = 0,
//     e = array.length - 1;
//   let ans = -1;
//   while (s <= e) {
//     const mid = ((s + e) / 2) | 0;
//     if (array[mid] >= target) {
//       ans = mid;
//       e = mid - 1;
//     } else {
//       s = mid + 1;
//     }
//   }
//   return ans;
// }
// console.log(searchInsert([1, 3, 5, 6],2));

// Floor/Ceil in Sorted Array

// function floorANDceil(array, target) {
//   let s = 0,
//     e = array.length - 1;
//   let floor = -1,
//     ceil = -1;
//   while (s <= e) {
//     const mid = ((s + e) / 2) | 0;
//     if (array[mid] === target)
//       return {
//         floor: -1,
//         ceil: -1,
//       };
//     else if (target > array[mid]) {
//       s = mid + 1;
//       floor = array[mid];
//     } else {
//       e = mid - 1;
//       ceil = array[mid];
//     }
//   }
//   return { floor, ceil };
// }
// console.log(floorANDceil([3, 4, 4, 7, 8, 10], 5));

//floor and ceil p2
// function floorANDceil(array, target) {
//   let floor = -1,
//     ceil = 1;
//   let s = 0,
//     e = array.length - 1;
//   while (s <= e) {
//     const mid = ((s + e) / 2) | 0;
//     if (target === array[mid]) return { floor: mid, ceil: mid };
//     else if (target > array[mid]) {
//       s = mid + 1;
//       floor = array[mid];
//     } else {
//       e = mid - 1;
//       ceil = array[mid];
//     }
//   }
//   return {
//     floor,
//     ceil,
//   };
// }

// console.log(floorANDceil([3, 4, 4, 7, 8, 10], 5));

// floor and ceil p3
// function floorCeil(array, target) {
//   let floor = -1,
//     ceil = -1;
//   let s = 0,
//     e = array.length - 1;
//   while (s <= e) {
//     const mid = ((s + e) / 2) | 0;
//     if (target === array[mid]) return { ceil: array[mid], floor: array[mid] };
//     else if (target > array[mid]) {
//       s = mid + 1;
//       floor = array[mid];
//     } else {
//       e = mid - 1;
//       ceil = array[mid];
//     }
//   }
//   return { floor, ceil,s:array[s],e:array[e] };
// }

// console.log(floorCeil([3, 4, 4, 7, 8, 10], 5))

//search insert
// function searchInsert(array, target) {
//   let s = 0;
//   e = array.length - 1;
//   while (s <= e) {
//     const mid = ((s + e) / 2) | 0;
//     if (target === array[mid]) return mid;
//     else if (target > array[mid]) {
//       s = mid + 1;
//     } else {
//       e = mid - 1;
//     }
//   }
//   return s;
// }
// console.log(searchInsert([1,3,5,6],2))

// function lowerBound(array, target) {
//   let s = 0,
//     e = array.length - 1;
//   while (s <= e) {
//     const mid = ((s + e) / 2) | 0;
//     if (target <= array[mid]) {
//       e = mid - 1;
//     } else {
//       s = mid + 1;
//     }
//   }
//   return s;
// }
// console.log(lowerBound([2, 4, 6, 8, 10, 12, 14, 16],6))
// console.log(lowerBound([2, 4, 6, 8, 10, 12, 14, 16],5))
// console.log(lowerBound([2, 4, 6, 8, 10, 12, 14, 16],17))

// function upperBound(array, target) {
//   let s = 0,
//     e = array.length - 1;
//   while (s <= e) {
//     const mid = ((s + e) / 2) | 0;
//     if (target < array[mid]) {
//       e = mid - 1;
//     } else {
//       s = mid + 1;
//     }
//   }
//   return s;
// }
// console.log(upperBound([2, 4, 6, 8, 10, 12, 14, 16],6))
// console.log(upperBound([2, 4, 6, 8, 10, 12, 14, 16],16))

function lowerBound(array, target) {
  let s = 0,
    e = array.length - 1;
  while (s <= e) {
    const mid = ((s + e) / 2) | 0;
    if (target <= array[mid]) {
      e = mid - 1;
    } else {
      s = mid + 1;
    }
  }
  return s;
}
console.log(lowerBound([2, 4, 6, 8, 10, 12, 14, 16], 6));
console.log(lowerBound([2, 4, 6, 8, 10, 12, 14, 16], 5));
console.log(lowerBound([2, 4, 6, 8, 10, 12, 14, 16], 17));

//array[mid]>=target

// function floorANDceil(array, target) {
//   let s = 0,
//     e = array.length - 1;
//   while (s <= e) {
//     const mid = ((s + e) / 2) | 0;
//     if (target === array[mid]) return { ceil: mid, floor: mid };
//     else if (target > array[mid]) {
//       s = mid + 1;
//     } else {
//       e = mid - 1;
//     }
//   }
//   return { ceil: array[s], floor: array[e] };
// }
// console.log(floorANDceil([3, 7, 11, 15, 19, 23, 27, 31],10))

//search insert
// function searchInsert(array, target) {
//   let s = 0,
//     e = array.length - 1;
//   while (s <= e) {
//     const mid = ((s + e) / 2) | 0;
//     if (target === array[mid]) return mid;
//     else if (target > array[mid]) {
//       s = mid + 1;
//     } else {
//       e = mid - 1;
//     }
//   }
//   return s;
// }
// console.log(searchInsert([1, 3, 5, 8], 5));

//Find First and Last Position of Element in Sorted Array
// function position(array, target) {
//   let left = -1,
//     right = -1;
//   for (let i = 0; i < array.length; i++) {
//     if (target === array[i]) {
//       if (left === -1) left = i;
//       right = i;
//     }
//   }
//   return [left, right];
// }
// console.log(position([5,7,7,8,8,10],8))
// console.log(position([5,7,7,8,8,10],6))

//Find First and Last Position of Element in Sorted Array--p2
// function position(array, target) {
//   let left = -1,
//     right = -1;
//   for (let i = 0; i < array.length; i++) {
//     if (target === array[i]) {
//       if (left === -1) left = i;
//       right = i;
//     }
//   }
//   return [left, right];
// }

// console.log(position([5,7,7,8,8,10],8))
// console.log(position([5,7,7,8,8,10],6))

//Find First and Last Position of Element in Sorted Array----p3
// function firstLast(array, target) {
//   let left = -1,
//     right = -1;
//   for (let i = 0; i < array.length; i++) {
//     if (target === array[i]) {
//       if (left === -1) left = i;
//       right = i;
//     }
//   }
//   return [left, right];
// }
// console.log(firstLast([5,7,7,8,8,10],8))
// console.log(firstLast([5,7,7,8,8,10],6))
// console.log(firstLast([1,2,3,4,5,6],6))


