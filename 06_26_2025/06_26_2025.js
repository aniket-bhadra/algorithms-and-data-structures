//fibon
// function fibon(n) {
//   const array = [0, 1];
//   for (let i = 2; i <= n; i++) {
//     array[i] = array[i - 1] + array[i - 2];
//   }
//   return array[n];
// }
// console.log(fibon(8))

//recursive
// function fibon(n, memory = {}) {
//   if (n === 1 || n === 0) return n;
//   if (memory[n] !== undefined) {
//     return memory[n];
//   }
//   memory[n] = fibon(n - 1, memory) + fibon(n - 2, memory);
//   return memory[n];
// }

// console.log(fibon(8));

//old way
// function fibon(n) {
//   if (n === 0) return 0;
//   let prev = 0,
//     curr = 1,
//     next = 0;
//   for (let i = 2; i <= n; i++) {
//     next = prev + curr;
//     prev = curr;
//     curr = next;
//   }
//   return curr;
// }
// console.log(fibon(8))

//total max freq

// function total(array) {
//   const map = {};
//   for (let i = 0; i < array.length; i++) {
//     if (map[array[i]] !== undefined) {
//       map[array[i]]++;
//     } else {
//       map[array[i]] = 1;
//     }
//   }
//   let total = 0;
//   for (const key in map) {
//     total = map[key] > total ? map[key] : total;
//   }
//   let result = 0;
//   for (const key in map) {
//     if (map[key] === total) {
//       result = result + total;
//     }
//   }
//   return result;
// }
// console.log(total([1,2,3,4,5]))

//top k--practice

// function topK(array, k) {
//   const map = {};
//   for (let i = 0; i < array.length; i++) {
//     if (map[array[i]] !== undefined) {
//       map[array[i]]++;
//     } else {
//       map[array[i]] = 1;
//     }
//   }
//   console.log(map);
//   const bucketsArray = new Array(array.length + 1).fill(null).map(() => []);
//   console.log(bucketsArray);

//   for (const key in map) {
//     bucketsArray[map[key]].push(parseInt(key));
//   }
//   console.log(bucketsArray);
//   const result = [];
//   for (let i = bucketsArray.length - 1; i >= 0 && result.length < k; i--) {
//     if (bucketsArray[i].length > 0) {
//       for (const elem of bucketsArray[i]) {
//         if (result.length < k) {
//           result.push(elem);
//         }
//       }
//     }
//   }
//   return result;
// }

// console.log(topK([1, 1, 1, 2, 2, 3], 2));

// //stack
// const stack = [];
// let totalSize = 5;
// let currentLength = stack.length;

// function push(x) {
//   if (currentLength >= totalSize) {
//     console.log("stack overflow");
//   } else {
//     stack[currentLength] = x;
//     currentLength++;
//   }
// }
// function pop() {
//   if (stack.length === 0) {
//     console.log("stack is empty");
//   } else {
//     const popped = stack[stack.length - 1];
//     stack.length = stack.length - 1;
//     currentLength--;
//     return popped;
//   }
// }

// function peek() {
//   if (stack.length === 0) {
//     console.log("stack is empty");
//   } else {
//     return stack[stack.length - 1];
//   }
// }
// console.log(stack);
// push(1);
// push(2);
// push(3);
// push(4);
// console.log(stack);
// pop();
// console.log(stack);
// console.log(peek());

// reverse a string with stack
// function reverseStr(str) {
//   const strArray = str.split("");
//   const stack = [];
//   let maxSize = strArray.length;
//   let currentLength = stack.length;
//   function push(x) {
//     if (currentLength >= maxSize) {
//       console.log("stack overflow");
//     } else {
//       stack[currentLength] = x;
//       currentLength++;
//     }
//   }
//   function pop() {
//     if (stack.length === 0) {
//       console.log("stack empty");
//     } else {
//       const popped = stack[stack.length - 1];
//       stack.length = stack.length - 1;
//       currentLength--;
//       return popped;
//     }
//   }
//   for (let i = 0; i < strArray.length; i++) {
//     push(strArray[i]);
//   }
//   for (let i = 0; i < strArray.length; i++) {
//     strArray[i] = pop();
//   }
//   return strArray.join("");
// }
// console.log(reverseStr("hello"))

//queue
const queue = [];
let maxSize = 5;
let currentSize = queue.length;

function enqueue(x) {
  if (currentSize >= maxSize) {
    console.log("Queue is full");
  } else {
    queue[currentSize] = x;
    currentSize++;
  }
}
function dequeue() {
  if (queue.length === 0) {
    console.log("queue is empty");
  } else {
    const start = queue[0];
    for (let i = 0; i < queue.length; i++) {
      queue[i] = queue[i + 1];
    }
    queue.length = queue.length - 1;
    currentSize--;
    return start;
  }
}
console.log(queue);
enqueue(1)
enqueue(2)
enqueue(3)
enqueue(4)
enqueue(5)
enqueue(6)
console.log(queue)
console.log(dequeue())
console.log(dequeue())
console.log(dequeue())
console.log(queue)
enqueue(77)
console.log(queue)
console.log(dequeue())
console.log(dequeue())
console.log(dequeue())

// class CircularQueue {
//   constructor(size) {
//     this.items = [];
//     this.maxSize = size;
//     this.currentSize = 0;
//     this.rear = 0;
//     this.front = 0;
//   }
//   enqueue(value) {
//     if (this.currentSize === this.maxSize) {
//       console.log("Queue is full");
//       return;
//     }
//     this.items[this.rear] = value;
//     this.rear = (this.rear + 1) % this.maxSize;
//     this.currentSize++;
//   }
//   dequeue() {
//     if (this.currentSize === 0) {
//       console.log("Queue is empty");
//       return;
//     }
//     const start = this.items[this.front];
//     this.items[this.front] = undefined;
//     this.front = (this.front + 1) % this.maxSize;
//     this.currentSize--;
//     return start;
//   }
// }
// const a = new CircularQueue(5);
// a.enqueue(10);
// a.enqueue(20);
// a.enqueue(30);
// a.enqueue(30);
// a.enqueue(30);
// a.enqueue(30);
// console.log(a.dequeue());
// console.log(a.dequeue());
// console.log(a.dequeue());
// console.log(a.dequeue());
// console.log(a.dequeue());
// console.log(a.dequeue());
// console.log(a);
