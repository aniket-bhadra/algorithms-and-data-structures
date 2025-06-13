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
// const queue = [];
// let currentSize = queue.length;
// const maxSize = 5;

// function enqueue(x) {
//   if (currentSize >= maxSize) {
//     console.log("queue is full");
//   } else {
//     queue[currentSize] = x;
//     currentSize++;
//   }
// }

// function dequeue() {
//   if (currentSize > 0) {
//     for (let i = 0; i <= queue.length - 1; i++) {
//       queue[i] = queue[i + 1];
//     }
//     queue.length = queue.length - 1;
//     currentSize--;
//   } else {
//     console.log("queue is empty");
//   }
// }
// enqueue(5);
// enqueue(6);
// enqueue(7);
// enqueue(8);
// enqueue(9);
// enqueue(10);
// enqueue(11);
// console.log(queue);

// dequeue();
// dequeue();
// dequeue();
// dequeue();
// dequeue();
// dequeue();
// dequeue();
// console.log(queue);

//circular queue
// class Queue {
//   constructor(size) {
//     this.max = size;
//     this.items = [];
//     this.currentSize = 0;
//     this.rear = -1;
//     this.front = -1;
//   }
//   enqueue(value) {
//     if (this.currentSize !== this.max) {
//       if (this.rear === this.max - 1) {
//         this.rear = 0;
//       } else {
//         this.rear++;
//       }
//       this.items[this.rear] = value;
//       this.currentSize++;
//       if (this.front === -1) {
//         this.front = this.rear;
//       }
//     }else{
//       console.log("queue is full")
//     }
//   }
//   dequeue() {
//     if (this.currentSize !== 0) {
//       const removedE = this.items[this.currentSize - 1];
//       this.items[this.front] = null;
//       if (this.front === this.max - 1) {
//         this.front = 0;
//       } else {
//         this.front++;
//       }
//       this.currentSize--;
//       return removedE;
//     } else {
//       this.front = -1;
//       this.rear = -1;
//       console.log("Queue is empty");
//     }
//   }
// }
// let a = new Queue(5);
// console.log(a)
// a.enqueue(10)
// a.enqueue(20)
// a.dequeue()
// a.enqueue(30)
// a.enqueue(40)
// a.enqueue(55)
// // a.enqueue(999)

// console.log(a)

//circular queue
// class CircularQueue {
//   constructor(size) {
//     this.maxSize = size;
//     this.currentSize = 0;
//     this.items = new Array(size);
//     this.front = -1;
//     this.rear = -1;
//   }
//   enqueue(value) {
//     if (this.currentSize === this.maxSize) {
//       console.log("Queue full");
//       return;
//     }
//     if (this.rear === this.maxSize - 1) {
//       this.rear = 0;
//     } else {
//       this.rear++;
//     }
//     this.items[this.rear] = value;
//     this.currentSize++;
//     if (this.front === -1) {
//       this.front++;
//     }
//   }
//   dequeue() {
//     if (this.currentSize === 0) {
//       console.log("Queue is empty");
//       return;
//     }
//     const removed = this.items[this.front];
//     this.items[this.front] = undefined;
//     if (this.front === this.maxSize - 1) {
//       this.front = 0;
//     } else {
//       this.front++;
//     }
//     this.currentSize--;
//     return removed;
//   }
// }

// class CircularQueue {
//   constructor(size) {
//     this.maxSize = size;
//     this.items = new Array(size);
//     this.count = 0;
//     this.front = 0;
//     this.rear = 0;
//   }
//   enqueue(value) {
//     if (this.count === this.maxSize) {
//       console.log("Queue is full");
//       return;
//     }
//     this.items[this.rear] = value;
//     this.rear = (this.rear + 1) % this.maxSize;
//     this.count++;
//   }
//   dequeue() {
//     if (this.count === 0) {
//       console.log("Queue is empty");
//       return;
//     }
//     const removed = this.items[this.front];
//     this.items[this.front] = undefined;
//     this.front = (this.front + 1) % this.maxSize;
//     this.count--;
//     return removed;
//   }
// }

// const a = new CircularQueue(5);
// a.enqueue(10);
// a.enqueue(20);
// a.enqueue(30);
// a.enqueue(40);

// console.log(a.dequeue());
// console.log(a.dequeue());
// console.log(a.dequeue());
// console.log(a.dequeue());
// console.log(a.dequeue());

// a.enqueue(40);
// console.log(a);

//practice - I

// function pow(x, n) {
//   let result = 1;
//   while (n > 0) {
//     if (n % 2 !== 0) result = result * x;
//     x = x * x;
//     n = Math.floor(n / 2);
//   }
// }

// function pow(x, n) {
//   let result = 1;
//   while (n > 0) {
//     if (n % 2 !== 0) result = result * x;
//     x = x * x;
//     n = Math.floor(n / 2);
//   }
//   console.log(result);
// }
// pow(2,18)

//practice-I
class CircularQueue {
  constructor(size) {
    this.maxSize = size;
    this.items = new Array(size);
    this.count = 0;
    this.front = 0;
    this.rear = 0;
  }
  enqueue(value) {
    if (this.count === this.maxSize) {
      console.log("Queue is full");
      return;
    }
    this.items[this.rear] = value;
    this.rear = (this.rear + 1) % this.maxSize;
    this.count++;
  }
  dequeue() {
    if (this.count === 0) {
      console.log("Queue is empty");
      return;
    }
    const removed = this.items[this.front];
    this.items[this.front] = undefined;
    this.front = (this.front + 1) % this.maxSize;
    this.count--;
    return removed;
  }
}
const a = new CircularQueue(5);
a.enqueue(10);
a.enqueue(20);
a.enqueue(30);
a.enqueue(40);

console.log(a.dequeue());
console.log(a.dequeue());
console.log(a.dequeue());
console.log(a.dequeue());
console.log(a.dequeue());

a.enqueue(40);
console.log(a);
