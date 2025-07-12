// //linear queue
// class LinearQueue {
//   constructor(size) {
//     this.items = [];
//     this.max = size;
//     this.currentSize = 0;
//   }
//   enqueue(value) {
//     if (this.currentSize === this.max) {
//       console.log("Queue is FULL!!!!");
//       return;
//     }
//     this.items[this.currentSize] = value;
//     this.currentSize++;
//   }
//   dequeue() {
//     if (this.currentSize === 0) {
//       console.log("Queue is empty");
//       return;
//     }
//     const removed = this.items[0];
//     for (let i = 0; i < this.items.length; i++) {
//       this.items[i] = this.items[i + 1];
//     }
//     this.items.length = this.items.length - 1;
//     this.currentSize--;
//     return removed;
//   }
// }

// const q = new LinearQueue(3);
// console.log(q);
// q.enqueue(5);
// q.enqueue(15);
// q.enqueue(25);
// console.log(q);
// console.log(q.dequeue());
// console.log(q.dequeue());
// console.log(q);
// q.enqueue(66);
// console.log(q);
// console.log(q.dequeue());
// console.log(q.dequeue());
// console.log(q.dequeue());

//circular queue
// class CircularQueue {
//   constructor(size) {
//     this.items = [];
//     this.max = size;
//     this.count = 0;
//     this.rear = 0;
//     this.front = 0;
//   }
//   enqueue(value) {
//     if (this.count === this.max) {
//       console.log("Queue is full!!!");
//       return;
//     }
//     this.items[this.rear] = value;
//     this.rear = (this.rear + 1) % this.max;
//     this.count++;
//   }
//   dequeue() {
//     if (this.count === 0) {
//       console.log("Queue is empty!!");
//       return;
//     }
//     const removed = this.items[this.front];
//     this.items[this.front] = undefined;
//     this.front = (this.front + 1) % this.max;
//     this.count--;
//     return removed;
//   }
// }
// const q= new CircularQueue(3)
// console.log(q)
// q.enqueue(5)
// q.enqueue(15)
// q.enqueue(25)
// console.log(q)
// q.enqueue(35)

// console.log(q.dequeue())
// console.log(q.dequeue())
// console.log(q)
// q.enqueue(36)
// q.enqueue(37)
// console.log(q)

//stack
// class Stack {
//   constructor(size) {
//     this.items = [];
//     this.max = size;
//     this.currentSize = 0;
//   }
//   push(value) {
//     if (this.currentSize === this.max) {
//       console.log("Stack Overflow!!");
//       return;
//     }
//     this.items[this.currentSize] = value;
//     this.currentSize++;
//   }
//   pop() {
//     if (this.currentSize === 0) {
//       console.log("Stack empty!!");
//       return;
//     }
//     const removed = this.items[this.currentSize - 1];
//     this.items.length = this.items.length - 1;
//     this.currentSize--;
//     return removed;
//   }
// }

// const s1= new Stack(3)
// console.log(s1)
// s1.push(5)
// s1.push(15)
// s1.push(25)
// s1.push(35)
// console.log(s1)
// console.log(s1.pop())
// console.log(s1.pop())
// console.log(s1)
// s1.push(999)
// console.log(s1)

//top K elements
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

//   for (let key in map) {
//     bucketsArray[map[key]].push(parseInt(key));
//   }
//   console.log(bucketsArray);
//   const result = [];

//   for (i = bucketsArray.length - 1; i >= 0 && result.length < k; i--) {
//     if (bucketsArray[i].length > 0) {
//       for (elem of bucketsArray[i]) {
//         if (result.length < k) {
//           result.push(elem);
//         }
//       }
//     }
//   }
//   return result;
// }

// console.log(topK([1, 1, 1, 2, 2, 3], 2));

//max consecutive 1s
// function max(array) {
//   let result = 0,
//     count = 0;
//   for (let i = 0; i < array.length; i++) {
//     if (array[i] === 1) {
//       count++;
//     } else {
//       result = count > result ? count : result;
//       count = 0;
//     }
//   }
//   result = count > result ? count : result;
//   return result;
// }
// console.log(max([1,1,0,1,1,1]))

//largest element in array

// function largest(array) {
//   let largest = array[0];
//   for (let i = 1; i < array.length; i++) {
//     if (array[i] > largest) {
//       largest = array[i];
//     }
//   }
//   return largest;
// }

// console.log(largest([2, 5, 1, 3, 2]));

//recursive

function largest1(array, i = 1, largest = array[0]) {
  if (i === array.length) return largest;
  if (array[i] > largest) {
    largest = array[i];
  }
  return largest1(array, i + 1, largest);
}

console.log(largest1([2, -5, 1, 3, 2]));

// built in

const largest2 = (array) => Math.max(...array);
console.log(largest2([2,5,8,9,1,7,1]))
