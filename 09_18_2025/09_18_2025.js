//implement a stack using queue
// class Stack {
//   constructor() {
//     this.queue = [];
//   }
//   push(value) {
//     this.queue.push(value);
//   }
//   pop() {
//     const size = this.queue.length;
//     for (let i = 0; i < size - 1; i++) {
//       this.queue.push(this.queue.shift());
//     }
//     return this.queue.shift();
//   }
//   top() {
//     const size = this.queue.length;
//     for (let i = 0; i < size - 1; i++) {
//       this.queue.push(this.queue.shift());
//     }
//     const element = this.queue[0];
//     this.queue.push(this.queue.shift());
//     return element;
//   }
//   isEmpty() {
//     return this.queue.length === 0;
//   }
// }
// const s1 = new Stack();
// console.log(s1);
// s1.push(10);
// s1.push(101);
// s1.push(102);
// console.log(s1);
// console.log(s1.pop());
// console.log(s1.pop());
// s1.push(999);
// s1.push(99);
// console.log(s1);
// console.log(s1.isEmpty());
// console.log(s1.top());

//implement a queue using stack
// class Queue {
//   constructor() {
//     this.inStack = [];
//     this.outStack = [];
//   }
//   enqueue(value) {
//     this.inStack.push(value);
//   }
//   dequeue() {
//     if (this.outStack.length === 0) {
//       if (this.inStack.length > 0) {
//         while (this.inStack.length > 0) {
//           this.outStack.push(this.inStack.pop());
//         }
//       }
//     }
//     return this.outStack.pop();
//   }
//   peek() {
//     if (this.outStack.length === 0) {
//       if (this.inStack.length > 0) {
//         while (this.inStack.length > 0) {
//           this.outStack.push(this.inStack.pop());
//         }
//       }
//     }
//     return this.outStack[this.outStack.length - 1];
//   }
//   isEmpty() {
//     return this.inStack.length === 0 && this.outStack.length === 0;
//   }
// }
// const q= new Queue()
// console.log(q)

// q.enqueue(10)
// q.enqueue(20)
// q.enqueue(30)
// q.enqueue(9990)
// console.log(q)

// console.log(q.dequeue())
// console.log(q.dequeue())
// console.log(q)

// console.log(q.peek())
// console.log(q.isEmpty())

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
//       if (stack.length > 0 && map[key] === stack[stack.length - 1]) {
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
// console.log(parenthesis("{}"))
// console.log(parenthesis( "([])"))
// console.log(parenthesis("([)]"))

//min stack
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
//       const newMin = Math.min(value, lastMin);
//       this.minStack.push(newMin);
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

// const s= new MinStack()
// console.log(s)
// s.push(10)
// s.push(20)
// s.push(30)
// console.log(s)
// console.log(s.pop())
// console.log(s)
// console.log(s.getMin())
// console.log(s.top())

//minStack p2
// class MinStack {
//   constructor() {
//     this.stack = [];
//     this.MinStack = [];
//   }
//   push(value) {
//     this.stack.push(value);
//     if (this.MinStack.length === 0) {
//       this.MinStack.push(value);
//     } else {
//       const lastMin = this.MinStack[this.MinStack.length - 1];
//       const value2 = Math.min(lastMin, value);
//       this.MinStack.push(value2);
//     }
//   }
//   pop() {
//     if (this.stack.length === 0) return;
//     this.stack.pop();
//     this.MinStack.pop();
//   }
//   top() {
//     return this.stack[this.stack.length - 1];
//   }
//   getMin() {
//     return this.MinStack[this.MinStack.length - 1];
//   }
// }

// const s1 = new MinStack();
// console.log(s1);
// s1.push(25);
// s1.push(256);
// s1.push(258);
// s1.push(257);
// console.log(s1);
// s1.pop();
// s1.pop();
// console.log(s1);
// console.log(s1.getMin());
// console.log(s1.top())

///bubble sort
// function bubbleSort(array) {
//   const lastIndex = array.length - 1;
//   for (let i = 0; i <= lastIndex - 1; i++) {
//     for (let j = 0; j <= lastIndex - 1 - i; j++) {
//       if (array[j] > array[j + 1]) {
//         let temp = array[j];
//         array[j] = array[j + 1];
//         array[j + 1] = temp;
//       }
//     }
//   }
// }
// const a=[25,24,23,22,21,20]
// bubbleSort(a)
// console.log(a)

//selection sort
// function selectionSort(array) {
//   let minIndex;
//   for (let i = 0; i < array.length; i++) {
//     minIndex = i;
//     for (let j = i+1; j < array.length; j++) {
//       if (array[j] < array[minIndex]) {
//         minIndex = j;
//       }
//     }
//     if (minIndex !== i) {
//       let temp = array[i];
//       array[i] = array[minIndex];
//       array[minIndex] = temp;
//     }
//   }
// }
// const a=[25,24,23,22,21,20]
// selectionSort(a)
// console.log(a)

// selection sort p2

// function selectionSort(array) {
//   let minIndex;
//   for (let i = 0; i < array.length; i++) {
//     minIndex = i;
//     for (let j = i + 1; j < array.length; j++) {
//       if (array[j] < array[minIndex]) {
//         minIndex = j;
//       }
//     }
//     if (minIndex !== i) {
//       let temp = array[i];
//       array[i] = array[minIndex];
//       array[minIndex] = temp;
//     }
//   }
// }
// const a=[25,24,23,22,21,20]
// selectionSort(a)
// console.log(a)

//selection sort
// function selectionSort(array) {
//   let minIndex;
//   for (let i = 0; i < array.length; i++) {
//     minIndex = i;
//     for (let j = i + 1; j < array.length; j++) {
//       if (array[j] < array[minIndex]) {
//         minIndex = j;
//       }
//     }
//     if (minIndex !== i) {
//       let temp = array[i];
//       array[i] = array[minIndex];
//       array[minIndex] = temp;
//     }
//   }
// }
// const a=[25,24,23,22,21,20]
// selectionSort(a)
// console.log(a)

//insertion sort
// function insertionSort(array) {
//   let temp, j;
//   for (let i = 1; i < array.length; i++) {
//     j = i - 1;
//     temp = array[i];
//     while (j >= 0 && array[j] >= temp) {
//       array[j + 1] = array[j];
//       j--;
//     }
//     array[j + 1] = temp;
//   }
// }
// const a = [25, 24, 23, 22, 21, 20];
// insertionSort(a);
// console.log(a);

// insertion sort p2
// function insertionSort(array) {
//   let temp, j;
//   for (let i = 1; i < array.length; i++) {
//     temp = array[i];
//     j = i - 1;
//     while (j >= 0 && array[j] >= temp) {
//       array[j + 1] = array[j];
//       j--;
//     }
//     array[j + 1] = temp;
//   }
// }
// const a=[25,24,23,22,21,20]
// insertionSort(a)
// console.log(a)

//p3
// function insertionSort(array) {
//   let temp, j;
//   for (let i = 1; i < array.length; i++) {
//     temp = array[i];
//     j = i - 1;
//     while (j >= 0 && array[j] >= temp) {
//       array[j + 1] = array[j];
//       j--;
//     }
//     array[j + 1] = temp;
//   }
// }
// const a=[25,24,23,22,21,20]
// insertionSort(a)
// console.log(a)

// p4
// function insertionSort(array) {
//   let temp, j;
//   for (let i = 1; i < array.length; i++) {
//     temp = array[i];
//     j = i - 1;
//     while (j >= 0 && array[j] >= temp) {
//       array[j + 1] = array[j];
//       j--;
//     }
//     array[j + 1] = temp;
//   }
// }

//p4 selection sort
// function selectionSort(array) {
//   let minIndex;
//   for (let i = 0; i < array.length; i++) {
//     minIndex = i;
//     for (let j = i + 1; j < array.length; j++) {
//       if (array[j] < array[minIndex]) {
//         minIndex = j;
//       }
//     }
//     if (minIndex !== i) {
//       let temp = array[i];
//       array[i] = array[minIndex];
//       array[minIndex] = temp;
//     }
//   }
// }
// const a=[25,24,23,22,21,20]
// selectionSort(a)
// console.log(a)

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
// const a=[8,9,6,10,5,1,13,14]
// console.log(quickSort(a))
// console.log(a)

// p2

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
function quickSort(array, low = 0, high = array.length - 1) {
  if (low < high) {
    pi = partition(array, low, high);
    quickSort(array, low, pi - 1);
    quickSort(array, pi + 1, high);
  }
  return array;
}
function partition(array, low, high) {
  const mid = Math.floor((low + high) / 2);
  if (array[low] > array[mid]) swap(array, low, mid);
  if (array[low] > array[high]) swap(array, low, high);
  if (array[mid] > array[high]) swap(array, mid, high);
  swap(array, mid, high);
  const pivot = array[high];
  let i = low - 1;
  for (let j = low; j < high; j++) {
    if (array[j] < pivot) {
      i++;
      swap(array, i, j);
    }
  }
  swap(array, i + 1, high);
  return i + 1;
}
function swap(array, low, high) {
  [array[high], array[low]] = [array[low], array[high]];
}
const a=[25,24,23,22,21,20]

console.log(quickSort(a))
console.log(a)
