//valid anagram
// function validAnagram(s, t) {
//   if (s.length !== t.length) return false;
//   const map = {};
//   for (let i = 0; i < s.length; i++) {
//     if (map[s[i]] === undefined) {
//       map[s[i]] = 1;
//     } else {
//       map[s[i]]++;
//     }
//   }
//   console.log(map);
//   for (let j = 0; j < t.length; j++) {
//     const key = t[j];
//     if (!(key in map) || map[key] === 0) {
//       return false;
//     }
//     map[key]--;
//   }
//   return true;
// }

// console.log(validAnagram("anagram", "nagaram"));
// console.log(validAnagram("car", "rat"))

//valid anagram
// function validAnagram(s, t) {
//   if (s.length !== t.length) return false;
//   const map = {};
//   for (let i = 0; i < s.length; i++) {
//     if (map[s[i]] === undefined) {
//       map[s[i]] = 1;
//     } else {
//       map[s[i]]++;
//     }
//   }
//   console.log(map);
//   for (let j = 0; j < t.length; j++) {
//     const key = t[j];
//     if (!(key in map) || map[key] === 0) {
//       return false;
//     }
//     map[key]--;
//   }
//   return true;
// }


//in place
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

//valid parenthesis