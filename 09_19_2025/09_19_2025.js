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
// const a=[25,24,23,22,21,20,19,18]

// console.log(quickSort(a))
// console.log(a)

//in place quick sort
// function quickSort(array, low = 0, high = array.length - 1) {
//   if (low < high) {
//     pi = partition(array, low, high);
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
//   let j = low - 1;
//   for (let i = low; i < high; i++) {
//     if (array[i] < pivot) {
//       j++;
//       swap(array, i, j);
//     }
//   }
//   swap(array, j + 1, high);
//   return j + 1;
// }

// function swap(array, low, high) {
//   [array[high], array[low]] = [array[low], array[high]];
// }

// const a=[25,24,23,22,21,20,19,18]
// quickSort(a)
// console.log(a)

//hybrid quick sort
// function hybridQuickSort(array, low = 0, high = array.length - 1) {
//   if (low < high) {
//     if (high - low < 10) {
//       insertionSort(array, low, high);
//       return;
//     }
//     const pi = partition(array, low, high);
//     hybridQuickSort(array, low, pi - 1);
//     hybridQuickSort(array, pi + 1, high);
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
//     temp = array[i];
//     j = i - 1;
//     while (j >= 0 && array[j] >= temp) {
//       array[j + 1] = array[j];
//       j--;
//     }
//     array[j + 1] = temp;
//   }
// }

// function swap(array, low, high) {
//   [array[high], array[low]] = [array[low], array[high]];
// }

// const a=[25,24,23,22,21,20,19,18,2,6,8,9,1]
// hybridQuickSort(a)
// console.log(a)

//selection sort

// function selectionSort(array) {
//    let minIndex;
//   for (let i = 0; i < array.length; i++) {
//      minIndex = i;
//      for (let j = i + 1; j < array.length; j++) {
//       if (array[minIndex] > array[j]) {
//         minIndex = j;
//       }
//     }
//     if (i !== minIndex) {
//        let temp = array[i];
//        array[i] = array[minIndex];
//        array[minIndex] = temp;
//       }
//    }
// }

// const a=[25,24,23,22,21,20,19,18,2,6,8,9,1]
// selectionSort(a)
// console.log(a)

//buy and sell stocks
// function buyAndSell(array) {
//   let alreadyBought = array[0];
//   let maxProfit = 0;
//   for (let i = 1; i < array.length; i++) {
//     if (array[i] < alreadyBought) {
//       alreadyBought = array[i];
//     } else {
//       let currentProfit = array[i] - alreadyBought;
//       maxProfit = Math.max(currentProfit, maxProfit);
//     }
//   }
//   return maxProfit;
// }
// console.log(buyAndSell([7,1,5,3,6,4]))
// console.log(buyAndSell([7,6,4,3,1]))

//p2

// function buyAndSell(array) {
//   let alreadyBought = array[0];
//   let maxProfit = 0;
//   for (let i = 1; i < array.length; i++) {
//     if (array[i] < alreadyBought) {
//       alreadyBought = array[i];
//     } else {
//       let currentProfit = array[i] - alreadyBought;
//       maxProfit = Math.max(currentProfit, maxProfit);
//     }
//   }
//   return maxProfit;
// }
// console.log(buyAndSell([7,1,5,3,6,4]))
// console.log(buyAndSell([7,6,4,3,1]))

//p3
// function buyAndSell(array) {
//   let alreadyBought = array[0];
//   let maxProfit = 0;
//   for (let i = 1; i < array.length; i++) {
//     if (array[i] < alreadyBought) {
//       alreadyBought = array[i];
//     } else {
//       const currentProfit = array[i] - alreadyBought;
//       maxProfit = Math.max(currentProfit, maxProfit);
//     }
//   }
//   return maxProfit;
// }

// // console.log(buyAndSell([7,1,5,3,6,4]))
// console.log(buyAndSell([7,6,4,3,1]))

//minStack
// class MinStack {
//   constructor() {
//     this.stack = [];
//     this.minStack = [];
//   }
//   push(value) {
//     this.stack.push(value);
//     if (this.minStack.length === 0) {
//       this.minStack.push(value);
//     } else {
//       const lastMin = this.minStack[this.minStack.length - 1];
//       const value2 = Math.min(lastMin, value);
//       this.minStack.push(value2);
//     }
//   }
//   pop() {
//     if (this.stack.length === 0) {
//       return;
//     }
//     this.stack.pop();
//     this.minStack.pop();
//   }
//   top() {
//     return this.stack[this.stack.length - 1];
//   }
//   getMin() {
//     return this.minStack[this.minStack.length - 1];
//   }
// }
// const s1 = new MinStack();
// console.log(s1);

// s1.push(25);
// s1.push(251);
// s1.push(215);
// s1.push(258);
// console.log(s1);
// s1.push(5);
// s1.pop();
// console.log(s1.getMin());
// console.log(s1.top());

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
// console.log(parenthesis("([])"))
// console.log(parenthesis("([)]"))

//max sub array print

// function print(array) {
//   let curr = array[0],
//     max = array[0];
//   let temp = 0,
//     s = 0,
//     e = 0;
//   for (let i = 1; i < array.length; i++) {
//     if (array[i] > array[i] + curr) {
//       temp = i;
//       curr = array[i];
//     } else {
//       curr = array[i] + curr;
//     }
//     if (curr > max) {
//       max = curr;
//       s = temp;
//       e = i;
//     }
//   }
//   return {
//     max,
//     array: array.slice(s, e + 1),
//   };
// }
// console.log(print([-2,1,-3,4,-1,2,1,-5,4]))
// console.log(print([5,4,-1,7,8]))
// console.log(print([8,1,-1,5]))

//check array sorted and rotated or not

// function check(array) {
//   let count = 1;
//   const len = array.length;
//   for (let i = 1; i < len * 2; i++) {
//     if (array[(i - 1) % len] < array[i % len]) {
//       count++;
//       if (count === len) return true;
//     } else {
//       count = 1;
//     }
//   }
//   return false;
// }

// console.log(check([3,4,5,1,2]))
// console.log(check([2,1,3,4]))
// console.log(check([1,2,3]))