//circular queue
// class CircularQueue {
//   constructor(size) {
//     this.items = [];
//     this.max = size;
//     this.count = 0;
//     this.front = 0;
//     this.rear = 0;
//   }
//   enqueue(value) {
//     if (this.count === this.max) {
//       console.log("Queue is full");
//       return;
//     }
//     this.items[this.rear] = value;
//     this.rear = (this.rear + 1) % this.max;
//     this.count++;
//   }
//   dequeue() {
//     if (this.count === 0) {
//       console.log("Queue is empty already!!");
//       return;
//     }
//     const removed = this.items[this.front];
//     this.items[this.front] = undefined;
//     this.front = (this.front + 1) % this.max;
//     this.count--;
//     return removed;
//   }
// }
// c= new CircularQueue(3)
// console.log(c)
// c.enqueue(22)
// c.enqueue(23)
// c.enqueue(24)
// c.enqueue(25)
// console.log(c.dequeue())
// console.log(c.dequeue())
// console.log(c.dequeue())
// console.log(c.dequeue())
// console.log(c.dequeue())
// console.log(c.dequeue())
// console.log(c)
// c.enqueue(77)
// console.log(c)

//practice --once more
// class Circular {
//   constructor(size) {
//     this.items = [];
//     this.max = size;
//     this.count = 0;
//     this.front = 0;
//     this.rear = 0;
//   }
//   enqueue(value) {
//     if (this.count === this.max) {
//       console.log("Queue is full");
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
// const q = new Circular(3);
// console.log(q);
// q.enqueue(22);
// q.enqueue(23);
// q.enqueue(24);
// console.log(q);
// q.dequeue();
// q.dequeue();
// q.dequeue();
// console.log(q);
// q.enqueue(999)
// console.log(q)

// console.log(q.items[1])

//practice --once more with making items private so that we can prevent random access

class CircularQueue {
  #items;
  constructor(size) {
    this.#items = [];
    this.max = size;
    this.count = 0;
    this.front = 0;
    this.rear = 0;
  }
  enqueue(x) {
    if (this.count === this.max) {
      console.log("Queue full");
      return;
    }
    this.#items[this.rear] = x;
    this.rear = (this.rear + 1) % this.max;
    this.count++;
  }
  dequeue() {
    if (this.count === 0) {
      console.log("Queue empty!");
      return;
    }
    const removed = this.#items[this.front];
    this.#items[this.front] = undefined;
    this.front = (this.front + 1) % this.max;
    this.count--;
    return removed;
  }
}
const a= new CircularQueue(3)
console.log(a)
a.enqueue(10)
a.enqueue(11)
a.enqueue(12)
console.log(a)
a.enqueue(999)
a.dequeue()
console.log(a)
a.enqueue(999)
console.log(a)