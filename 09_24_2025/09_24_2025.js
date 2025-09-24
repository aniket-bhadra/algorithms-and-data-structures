//valid anagram

// function anagram(s, t) {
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
//   for (let i = 0; i < t.length; i++) {
//     const key = t[i];
//     if (!(key in map) || map[key] === 0) {
//       return false;
//     }
//     map[key]--;
//   }
//   console.log(map);
//   return true;
// }

// console.log(anagram("ab", "a"));

//valid anagram - p2
// function anagram(s, t) {
//   if (s.length !== t.length) return false;
//   const map = {};
//   for (let i = 0; i < s.length; i++) {
//     if (map[s[i]] === undefined) {
//       map[s[i]] = 1;
//     } else {
//       map[s[i]]++;
//     }
//   }
//   console.log(map)
//   for (let j = 0; j < t.length; j++) {
//     const key = t[j];
//     if (!(key in map) || map[key] === 0) {
//       return false;
//     }
//     map[key]--;
//   }
//   console.log(map);
//   return true;
// }

// let s = "anagram",
//   t = "nagaram";
// console.log(anagram(s, t));
// console.log(anagram("ab", "a"));
// console.log(anagram("",""))

//valid anagram - p3
// function validAnagram(s, t) {
//   if (s.length !== t.length) return false;
//   const map = {};
//   for (let i = 0; i < s.length; i++) {
//     if (map[s[i]] === undefined) {
//       map[s[i]]++;
//     } else {
//       map[s[i]] = 1;
//     }
//   }
//   for (let j = 0; j < t.length; j++) {
//     const key = t[j];
//     if (!(key in map) || map[key] === 0) {
//       return false;
//     }
//     map[key]--;
//   }
//   return true;
// }

//valid parenthesis
// function parenthesis(s) {
//   const map = {
//     ")": "(",
//     "}": "{",
//     "]": "[",
//   };
//   const stack = [];
//   for (let i = 0; i < s.length; i++) {
//     const key = s[i];
//     if (key in map) {
//       if (stack.length > 0 && stack[stack.length - 1] === map[key]) {
//         stack.pop();
//       } else {
//         return false;
//       }
//     } else {
//       stack.push(key);
//     }
//   }
//   return stack.length === 0;
// }

// console.log(parenthesis("()"))
// console.log(parenthesis("(){}"))
// console.log(parenthesis("({})"))
// console.log(parenthesis("({]})"))

//valid anagram - p4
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
//   for (let j = 0; j < t.length; j++) {
//     const key = t[j];
//     if (!(key in map) || map[key] === 0) {
//       return false;
//     }
//     map[key]--;
//   }
//   return true;
// }
// console.log(validAnagram("aabbcc", "abcabc"));           // true
// console.log(validAnagram("abcd", "abc"));                // false
// console.log(validAnagram("aabbc", "abbbc"));             // false
// console.log(validAnagram("aaabbbcccddd", "aaabbbcccdd")); // false

//find peak element
// function peakElement(array) {
//   if (array[0] > array[1]) return 0;
//   if (array[array.length - 1] > array[array.length - 2])
//     return array.length - 1;
//   let s = 1,
//     e = array.length - 2;
//   while (s <= e) {
//     const mid = Math.floor((s + e) / 2);
//     if (array[mid] > array[mid + 1] && array[mid] > array[mid - 1]) return mid;
//     else if (array[mid] < array[mid + 1]) {
//       s = mid + 1;
//     } else {
//       e = mid - 1;
//     }
//   }
// }
// console.log(peakElement([1,2,3,1]))
// console.log(peakElement([1,2,1,3,5,6,4]))

//peak element -p2
// function peakElement(array) {
//   if (array.length === 1) return 0;
//   if (array[0] > array[1]) return 0;
//   if (array[array.length - 1] > array[array.length - 2])
//     return array.length - 1;
//   let s = 1,
//     e = array.length - 2;
//   while (s <= e) {
//     const mid = Math.floor((e - s) / 2) + s;
//     if (array[mid] > array[mid + 1] && array[mid] > array[mid - 1]) return mid;
//     else if (array[mid] < array[mid + 1]) {
//       s = mid + 1;
//     } else {
//       e = mid - 1;
//     }
//   }
// }
// console.log(peakElement([1,2,3,1]))
// console.log(peakElement([1,2,1,3,5,6,4]))

//pow recursive
// function pow(x, n, result=1) {
//   if (n < 0) {
//     x = 1 / x;
//     n = -n;
//   }
//   if (n === 0) return result;
//   if (n % 2 !== 0) result = result * x;
//   x = x * x;
//   n = (n / 2) | 0;
//   return pow(x, n, result);
// }
// console.log(pow(2,3))
// console.log(pow(2,-2))

//recursive
// function pow(x, n, result = 1) {
//   if (n < 0) {
//     x = 1 / x;
//     n = -n;
//   }
//   if (n === 0) return result;
//   if (n % 2 !== 0) result = result * x;
//   x = x * x;
//   n = (n / 2) | 0;
//   return pow(x, n, result);
// }

// console.log(pow(2,5))
// console.log(pow(2,-2))
// console.log(pow(2,-8.5))

//reverse integer
// function reverse(n) {
//   let max = 2147483647,
//     min = -2147483648,
//     truncatedMax = (max / 10) | 0,
//     truncatedMin = (min / 10) | 0;
//   let result = 0;
//   while (n !== 0) {
//     const lastDigit = n % 10;
//     n = (n / 10) | 0;
//     if (
//       result > truncatedMax ||
//       (result === truncatedMax && lastDigit > max % 10)
//     )
//       return 0;
//     if (
//       result < truncatedMin ||
//       (result === truncatedMin && lastDigit < min % 10)
//     )
//       return 0;
//     result = result * 10 + lastDigit;
//   }
//   return result;
// }
// console.log(reverse(5644444754))
// console.log(reverse(-56741444))
// console.log(reverse(-54154654756))

//reverse integer p2
// function reverse(n) {
//   const max = 2147483647,
//     min = -2147483648,
//     truncatedMax = (max / 10) | 0,
//     truncatedMin = (min / 10) | 0;
//   let rev = 0;
//   while (n !== 0) {
//     const lastDigit = n % 10;
//     n = (n / 10) | 0;
//     if (rev > truncatedMax || (rev === truncatedMax && lastDigit > max % 10))
//       return 0;
//     if (rev < truncatedMin || (rev === truncatedMin && lastDigit < min % 10))
//       return 0;
//     rev = rev * 10 + lastDigit;
//   }
//   return rev
// }
// console.log(reverse(589))
// console.log(reverse(-8971))
// console.log(reverse(5644444754))
// console.log(reverse(-56741444))
// console.log(reverse(-54154654756))

// function bestTimetoBuyAndSell(array) {
//   let alreadyBought = array[0];
//   let profit = 0;
//   for (let i = 1; i < array.length; i++) {
//     if (array[i] < alreadyBought) {
//       alreadyBought = array[i];
//     } else {
//       const currentProfit = array[i] - alreadyBought;
//       profit = Math.max(currentProfit, profit);
//     }
//   }
//   return profit;
// }
// console.log(bestTimetoBuyAndSell([7, 1, 5, 3, 6, 4]));
// console.log(bestTimetoBuyAndSell([7,6,4,3,1]));

//p2
// function bestTime(array) {
//   let alreadyBought = array[0];
//   let profit = 0;
//   for (let i = 1; i < array.length; i++) {
//     if (array[i] < alreadyBought) {
//       alreadyBought = array[i];
//     } else {
//       let currentProfit = array[i] - alreadyBought;
//       profit = Math.max(currentProfit, profit);
//     }
//   }
//   return profit;
// }

// console.log(bestTime([7, 6, 4, 3, 1]));
// console.log(bestTime([7, 1, 5, 3, 6, 4]));

//quick sort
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
// console.log(quickSort([25,24,23,22,21,20]))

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
//     if (left[i] >= right[j]) {
//       result.push(right[j]);
//       j++;
//     } else {
//       result.push(left[i]);
//       i++;
//     }
//   }
//   return [...result, ...left.slice(i), ...right.slice(j)];
// }

// console.log(mergeSort([25, 24, 23, 22, 21]));

//quick sort in place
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
//   for (let i = low; i <= high; i++) {
//     j = i - 1;
//     temp = array[i];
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

// const a=[25,24,23,22,21,20,19,18,17,16,15,14,13]
// quickSort(a)
// console.log(a)

//selection sort
// function selectionSort(array) {
//   let minIndex;
//   for (let i = 0; i < array.length; i++) {
//     minIndex = i;
//     for (let j = i + 1; j <= array.length; j++) {
//       if (array[minIndex] > array[j]) {
//         minIndex = j;
//       }
//     }
//     if (i !== minIndex) {
//       let temp = array[minIndex];
//       array[minIndex] = array[i];
//       array[i] = temp;
//     }
//   }
// }

// const a=[25,24,23,22,21,20,19,18,17,16,15,14,13]
// selectionSort(a)
// console.log(a)


