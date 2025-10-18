
// //in place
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
//   if (array[high] > array[low]) swap(array, low, high);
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
// console.log(quickSort(a))
// console.log(a)

// //hybrid sort

// function hybridSort(array, low = 0, high = array.length - 1) {
//   if (low < high) {
//     if (high - low < 10) {
//       insertionSort(array, low, high);
//       return;
//     }
//     const pi = partition(array, low, high);
//     hybridSort(array, low, pi - 1);
//     hybridSort(array, pi + 1, high);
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
// function swap(array, low, high) {
//   [array[high], array[low]] = [array[low], array[high]];
// }
// const a1 = [20, 19, 18, 17, 16, 15, 14, 13, 121, 11, 10, 9, 8, 7, 6];
// console.log(hybridSort(a1));
// console.log(a1);




//sorting
// function bubbleSort(array1) {
//   let temp = 0;
//   for (let i = 0; i <= array1.length - 1; i++) {
//     for (let j = 0; j <= array1.length - 1; j++) {
//       if (array1[i] < array1[j]) {
         
//         temp = array1[j];
//         array1[j] = array1[i];
//         array1[i] = temp;
//       }
//     }
//   }
//   console.log(array1)
// }
// const a = [28, 65, 48, 24];
// bubbleSort(a);





// var merge = function(intervals) {
//   if (intervals.length <= 1) return intervals;

//     intervals.sort((a, b) => a[0] - b[0]);
//     const merged = [intervals[0]];
  
//   for (let i = 1; i < intervals.length; i++) {
//     const last = merged[merged.length - 1];
//     const current = intervals[i];
//     if (current[0] <= last[1]) last[1] = Math.max(last[1],  current[1]);
   
//     else merged.push(current);
//   }
//   return merged;
// };




// function merge (intervals) {
//   if (intervals.length <= 1) return intervals;

//     intervals.sort((a, b) => a[0] - b[0]);
//     const merged = [intervals[0]];
  
//   for (let i = 1; i < intervals.length; i++) {
//     const last = merged[merged.length - 1];
//     const current = intervals[i];
//     if (current[0] <= last[1]) last[1] = Math.max(last[1],  current[1]);
   
//     else merged.push(current);
//   }
//   return merged;
// };





var majorityElement = function(nums) {
  let count = 0, candidate = null;
  
  for (let num of nums) {
    if (count === 0) candidate = num;
    count += (num === candidate) ? 1 : -1
  }
  
  return candidate;
};

console.log(majorityElement([3,2,3]))
