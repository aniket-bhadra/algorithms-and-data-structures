//fibon
// function fibon(n) {
//   if (n === 0) return 0;
//   if (n === 1) return 1;
//   let prev = 0,
//     curr = 1,
//     next = 0;
//   for (let i = 2; i <= n; i++) {
//     next = prev + curr;
//     prev = curr;
//     curr = next;
//   }
//   return next;
// }
// console.log(fibon(8));

// function fibon(n) {
//   const arr = [0, 1];
//   for (let i = 2; i <= n; i++) {
//     arr[i] = arr[i - 1] + arr[i - 2];
//   }
//   return arr[n];
// }
// console.log(fibon(8))

// function fibon(n, memory = {}) {
//   if (n === 1 || n === 0) return n;
//   if (memory[n]) return memory[n];
//   memory[n] = fibon(n - 1, memory) + fibon(n - 2, memory);
//   return memory[n];
// }

// console.log(fibon(8));

// const stack = [];
// let maxSize = 5;
// let currentLength = stack.length;

// function push(x) {
//   if (currentLength > maxSize) {
//     console.log("stack overflow");
//   } else {
//     stack[currentLength] = x;
//     currentLength++;
//   }
// }
// function pop() {
//   if (currentLength === 0) {
//     console.log("stack already empty");
//   } else {
//     let topElement = stack[currentLength - 1];
//     stack.length = stack.length - 1;
//     currentLength--;
//     return topElement;
//   }
// }
// function peek() {
//   if (currentLength === 0) {
//     console.log("stack already empty");
//   } else {
//     return stack[currentLength - 1];
//   }
// }

// console.log(stack);
// push(25);
// push(26);
// push(27);
// push(28);
// push(29);
// pop();

// peek();
// console.log(stack);
// console.log(peek());

//reverse a string
// function reverseStr(str) {
//   console.log(str.split("").reverse().join(""));
// }

//reverse a string with stack
// function reverseStr(str) {
//   strArray = str.split("");
//   console.log(strArray);
//   const stack = [];
//   let maxSize = strArray.length;
//   let currentLength = 0;
//   function push(x) {
//     if (currentLength >= maxSize) {
//       console.log("stack overflow");
//       return undefined;
//     } else {
//       stack[currentLength] = x;
//       currentLength++;
//     }
//   }
//   function pop() {
//     if (currentLength === 0) {
//       console.log("stack empty");
//       return undefined;
//     } else {
//       const top = stack[currentLength - 1];
//       stack.length = stack.length - 1;
//       currentLength--;
//       return top;
//     }
//   }
//   for (let i = 0; i <= strArray.length - 1; i++) {
//     push(strArray[i]);
//   }
//   for (let i = 0; i <= strArray.length - 1; i++) {
//     strArray[i] = pop();
//   }
//   return strArray.join("");
// }
// console.log(reverseStr("hello"));

//queue
const queue = [];
let currentSize = queue.length;
const maxSize = 5;

function enqueue(x) {
  if (currentSize >= maxSize) {
    console.log("queue is full");
  } else {
    queue[currentSize] = x;
    currentSize++;
  }
}

function dequeue() {
  if (currentSize > 0) {
    for (let i = 0; i <= queue.length - 1; i++) {
      queue[i] = queue[i + 1];
    }
    queue.length = queue.length - 1;
    currentSize--;
  } else {
    console.log("queue is empty");
  }
}
enqueue(5);
enqueue(6);
enqueue(7);
enqueue(8);
enqueue(9);
enqueue(10);
enqueue(11);
console.log(queue);

dequeue();
dequeue();
dequeue();
dequeue();
dequeue();
dequeue();
dequeue();
console.log(queue);
