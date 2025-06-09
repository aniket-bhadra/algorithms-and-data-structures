//linear search
// function linearSearch(array, target) {
//   for (let i = 0; i <= array.length - 1; i++) {
//     if (array[i] === target) {
//       return i;
//     }
//   }
//   return -1;
// }

//recursive
// function linearSearch(array, target, i = 0) {
//    if (i > array.length - 1) {
//       return -1;
//    }
//    if (array[i] === target) return i;
//    return linearSearch(array, target, i + 1);
// }

//betterLinearSearch
// function betterLinearSearch(array, target) {
//    let s = 0,
//    e = array.length - 1;
//    while (s <= e) {
//       if (array[s] === target) return s;
//       if (array[e] === target) return e;
//       s++;
//       e--;
//    }
//    return -1;
// }

//recursive
// function betterLinearSearch(array, target, s = 0, e = false) {
//    if (e === false) e = array.length - 1;
//    if (s > e) {
//       return -1;
//    }
//    if (array[s] === target) return s;
//    if (array[e] === target) return e;
//    return betterLinearSearch(array, target, s + 1, e - 1);
// }

//binary search
// function binarySearch(array, target) {
//    let s = 0,
//    e = array.length - 1,
//    m = 0;
//    while (s <= e) {
//     m = Math.floor((e - s) / 2) + s;
//     if (array[m] === target) return m;
//     if (target > array[m]) {
//        s = m + 1;
//       }
//       if (target < array[m]) {
//          e = m - 1;
//       }
//    }
//    return -1;
// }

//recursive
// function binarySearch(array, target, s = 0, e = false) {
//    if (e === false) e = array.length - 1;
//    if (s > e) return -1;
//    let m = Math.floor((e - s) / 2) + s;
//    if (target === array[m]) return m;
//    if (target > array[m]) {
//       return binarySearch(array, target, m + 1, e);
//    }
//    if (target < array[m]) {
//       return binarySearch(array, target, s, m - 1);
//    }
// }

//    const array=[22,33,44,55,66,77,88,99]
//    const target=55
//    console.log(binarySearch(array,target))

//sqrt
// function sqrt(n) {
//   let s = 1,
//     e = n,
//     m = 0,
//     result = 1;
//   while (s <= e) {
//     m = Math.floor((e - s) / 2) + s;
//     if (m * m === n) return m;
//     if (m * m > n) {
//       e = m - 1;
//     }
//     if (m * m < n) {
//       result = m;
//       s = m + 1;
//     }
//   }
//   return result;
// }

// recursive

// function sqrt(n, s = 1, e = false, result = 1) {
//    if (e === false) e = n;
//    if (s > e) {
//       return result;
//    }
//    let m = Math.floor((e - s) / 2) + s;
//    if (m * m === n) return m;
//    if (m * m > n) {
//       return sqrt(n, s, m - 1, result);
//    }
//    if (m * m < n) {
//       result = m;
//       return sqrt(n, m + 1, e, result);
//    }
// }
// console.log(sqrt(20));

//insert element in the array
// function insert(array, newElem, newIndex) {
//   for (let i = array.length - 1; i >= 0; i--) {
//     if (i >= newIndex) {
//       array[i + 1] = array[i];
//       if (i === newIndex) {
//         array[newIndex] = newElem;
//       }
//     }
//   }
//   return array;
// }

//recursive
// function insert(array, newIndex, newElem, i = false) {
//   if (i === false) i = array.length - 1;
//   if (i < 0) return;
//   if (i >= newIndex) {
//     array[i + 1] = array[i];
//     if (i === newIndex) {
//       array[newIndex] = newElem;
//     }
//   }
//   return insert(array, newIndex, newElem, i - 1);
// }
// insert(array,5,6666)
// console.log(array)

//delete
// function deleteA(array, index) {
//   for (let i = 0; i <= array.length - 1; i++) {
//     if (i >= index) {
//       array[i] = array[i + 1];
//     }
//   }
//   array.length = array.length - 1;
// }

//recursive
// function deleteA(array, index, i = 0) {
//    if (i > array.length - 1) {
//     array.length = array.length - 1;
//     return;
//    }
//    if (i >= index) {
//       array[i] = array[i + 1];
//    }
//    return deleteA(array, index, i + 1);
// }

// const array = [12, 22, 33, 44, 55, 66, 77, 88, 99];
// deleteA(array, 2);
// console.log(array);

