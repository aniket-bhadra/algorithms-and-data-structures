//pow
// function pow(x, n) {
//   let result = 1;
//   while (n > 0) {
//     if (n % 2 !== 0) result = result * x;
//     x = x * x;
//     n = (n / 2) | 0;
//   }
//   return result;
// }

// console.log(pow(2,10))

//recursive pow
// function pow(x, n, result = 1) {
//   if (n <= 0) return result;
//   if (n % 2 !== 0) result = result * x;
//   x = x * x;
//   n = (n / 2) | 0;
//   return pow(x, n, result);
// }

// console.log(pow(2,10))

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

// const a = [25, 1, 8, 9, 4, 66, 77, 88, 2, 0, 6, 4];
// console.log(mergeSort(a));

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
//     j = 0,
//     k = 0;
//   const result = [];
//   while (i < left.length && j < right.length) {
//     if (left[i] < right[j]) {
//       result[k] = left[i];
//       i++;
//       k++;
//     } else {
//       result[k] = right[j];
//       j++;
//       k++;
//     }
//   }
//   while (i < left.length) {
//     result[k] = left[i];
//     i++;
//     k++;
//   }
//   while (j < right.length) {
//     result[k] = right[j];
//     j++;
//     k++;
//   }
//   return result;
// }

// const a = [25, 1, 8, 9, 4, 66, 77, 88, 2, 0, 6, 4];
// console.log(mergeSort(a));

// recursive sqrt
// function sqrt(n, result = 1, s = 1, e = n) {
//   if (s > e) return result;
//   const mid = ((s + e) / 2) | 0;
//   if (mid * mid === n) return mid;
//   if (mid * mid > n) {
//     return sqrt(n, result, s, mid - 1);
//   }
//   if (mid * mid < n) {
//     result = mid;
//     return sqrt(n, result, mid + 1, e);
//   }
// }

// console.log(sqrt(20))

//hybrid sort

// function hybridSort(array, s = 0, e = array.length - 1) {
//   if (s < e) {
//     if (s + e < 10) {
//       insertionSort(array, s, e);
//       return;
//     }
//     const pi = partition(array, s, e);
//     hybridSort(array, s, pi - 1);
//     hybridSort(array, pi + 1, e);
//   }
//   return array;
// }

// function partition(array, low, high) {
//   const mid = ((low + high) / 2) | 0;
//   if (array[low] > array[mid]) swap(array, low, mid);
//   if (array[low] > array[high]) swap(array, low, high);
//   if (array[mid] > array[high]) swap(array, mid, high);
//   swap(array, mid, high);
//   let i = low - 1;
//   const pivot = array[high];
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
//   let temp, j;
//   for (let i = low + 1; i <= high; i++) {
//     temp = array[i];
//     j = i - 1;
//     while (j >= low && array[j] > temp) {
//       array[j + 1] = array[j];
//       j--;
//     }
//     array[j + 1] = temp;
//   }
// }

// const a = [25, 1, 8, 9, 4, 66, 77, 88, 2, 0, 6, 4];

// console.log(hybridSort(a));
// console.log(a);

//reverse
// function reverse(array) {
//   const reversedArray = [];
//   for (let i = 0; i < array.length; i++) {
//     reversedArray[i] = array[array.length - 1 - i];
//   }
//   return reversedArray;
// }
const a = [5, 4, 3, 2, 1];
// console.log(reverse(a))

//in place reverse array
// function reverse(array) {
//   let s = 0,
//     e = array.length - 1;
//   while (s < e) {
//     let temp = array[s];
//     array[s] = array[e];
//     array[e] = temp;
//     s++;
//     e--;
//   }
// }

// console.log(reverse(a))
// console.log(a)

//recursion

// function reverse(array, s = 0, e = array.length - 1) {
//   if (s >= e) return array;
//   let temp = array[s];
//   array[s] = array[e];
//   array[e] = temp;
//   reverse(array, s + 1, e - 1);
// }
// console.log(reverse(a))
// console.log(a)

//right rotation
// [1,2,3,4,5,6,7], k=2       => [6,7,1,2,3,4,5]

// function rightRotation(array, k) {
// k=k%array.length
//   reverse(array, 0, array.length - 1);
//   reverse(array, 0, k - 1);
//   reverse(array, k, array.length - 1);
// }

// function reverse(array, s, e) {
//   while (s < e) {
//     let temp = array[s];
//     array[s] = array[e];
//     array[e] = temp;
//     s++;
//     e--;
//   }
// }

// const b= [1,2,3,4,5,6,7]

// rightRotation(b,2)
// console.log(b)

//left rotation
// [1,2,3,4,5,6,7],k=2 =>       [3,4,5,6,7,1,2]

// function leftRotation(array, k, s = 0, e = array.length - 1) {
//   k = k % array.length;
//   reverse(array, s, k - 1);
//   reverse(array, k, array.length - 1);
//   reverse(array, 0, array.length - 1);
// }

// function reverse(array, s, e) {
//   while (s < e) {
//     let temp = array[s];
//     array[s] = array[e];
//     array[e] = temp;
//     s++;
//     e--;
//   }
// }
// const c = [1, 2, 3, 4, 5, 6, 7];
// console.log(leftRotation(c, 2));
// console.log(c);

//insert element
function insert(array, index, value) {
  for (let i = array.length - 1; i >= 0; i--) {
    console.log(i)
    if (i >= index) {
      array[i + 1] = array[i];
      if (i === index) {
        array[i] = value;
      }
    }
  }
}
const q = [22, 23, 24, 25, 26, 27, 28];
console.log(insert(q, 3, 400));
console.log(q);
