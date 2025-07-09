//linear queue
// const queue = [];
// const max = 3;
// let currentSize = 0;

// function enqueue(value) {
//   if (currentSize === max) {
//     console.log("Queue is full!!");
//     return;
//   }
//   queue[currentSize] = value;
//   currentSize++;
// }

// function dequeue() {
//   if (currentSize === 0) {
//     console.log("Queue is empty");
//     return;
//   }
//   const removed = queue[0];
//   for (let i = 0; i < queue.length; i++) {
//     queue[i] = queue[i + 1];
//   }
//   queue.length = queue.length - 1;
//   currentSize--;
//   return removed;
// }

// enqueue(5)
// enqueue(10)
// enqueue(15)
// console.log(dequeue())
// console.log(dequeue())
// enqueue(25)
// console.log(queue)

//circular queue

// class Queue {
//   items = [];
//   count = 0;
//   front = 0;
//   rear = 0;
//   constructor(size) {
//     this.max = size;
//   }
//   enqueue(value) {
//     if (this.count === this.max) {
//       console.log("Queue is full!!");
//       return;
//     }
//     this.items[this.rear] = value;
//     this.rear = (this.rear + 1) % this.max;
//     this.count++;
//   }
//   dequeue() {
//     if (this.count === 0) {
//       console.log("Queue is empty");
//       return;
//     }
//     const removed = this.items[this.front];
//     this.items[this.front] = undefined;
//     this.front = (this.front + 1) % this.max;
//     this.count--;
//     return removed;
//   }
// }
// q = new Queue(3);
// q.enqueue(5);
// q.enqueue(10);
// q.enqueue(15);
// console.log(q.dequeue());
// console.log(q.dequeue());
// q.enqueue(25);
// console.log(q);

//remove duplicates from sorted array
// function removeDuplicates(array) {
//   let pos = 1;
//   for (let i = 1; i < array.length; i++) {
//     if (array[i] !== array[i - 1]) {
//       array[pos] = array[i];
//       pos++;
//     }
//   }
//   console.log(array.slice(0,pos))
//   return pos;
// }
// const a = [0, 0, 1, 1, 1, 2, 2, 2, 3, 3, 3, 4, 5];
// console.log(removeDuplicates(a));
// console.log(a)

//for non sorted array remove duplicates
// function removeDuplicates(array) {
//   let pos = 1;
//   for (let i = 1; i < array.length; i++) {
//     if (array[i] !== array[i - 1]) {
//       array[pos] = array[i];
//       pos++;
//     }
//   }
//   console.log(array.slice(0,pos).sort())
//   return pos;
// }
// const a=[0,0,5,5,1,1,1,2,2,3,3]
// console.log(removeDuplicates(a))
// console.log(a)

//fibon
// function fibon(n) {
//   const arr = [0, 1];
//   for (let i = 2; i <= n; i++) {
//     arr[i] = arr[i - 1] + arr[i - 2];
//   }
//   console.log(arr);
//   return arr[n];
// }
// console.log(fibon(8))

// function fibon(n, memory = {}) {
//   if (n === 1 || n === 0) return n;
//   if (memory[n] !== undefined) return memory[n];
//   memory[n] = fibon(n - 1, memory) + fibon(n - 2, memory);
//   return memory[n];
// }
// console.log(fibon(7))

// function fibon(n) {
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

//bubble sort
function bubbleSort(array) {
  const lastIndex = array.length - 1;
  for (let i = 0; i <= lastIndex - 1; i++) {
    for (let j = 0; j <= lastIndex - 1 - i; j++) {
      if (array[j] > array[j + 1]) {
        let temp = array[j];
        array[j] = array[j + 1];
        array[j + 1] = temp;
      }
    }
  }
}
const a=[16,15,14,13,12,11,10]
bubbleSort(a)
console.log(a)
