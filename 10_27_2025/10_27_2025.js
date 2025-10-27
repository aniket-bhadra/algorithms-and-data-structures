
//count max frequency

// function countMax(array) {
//   const map = {};
//   for (let i = 0; i < array.length; i++) {
//     if (map[array[i]] !== undefined) {
//       map[array[i]]++;
//     } else {
//       map[array[i]] = 1;
//     }
//   }
//   console.log(map)
//   let max = 0;
//   for (key in map) {
//     max = map[key] > max ? map[key] : max;
//   }
//   let result = 0;
//   for (key in map) {
//     if (map[key] === max) {
//       result = result + map[key];
//     }
//   }
//   return result;
// }

// console.log(countMax([1,2,3,4,5]))
// console.log(countMax([1,2,2,3,1,4]))

// //topK--p2
// function topK(array, k) {
//   const map = {};
//   for (let i = 0; i < array.length; i++) {
//     if (map[array[i]] === undefined) {
//       map[array[i]] = 1;
//     } else {
//       map[array[i]]++;
//     }
//   }
//   console.log(map);
//   const buckets = new Array(array.length + 1).fill(null).map(() => []);
//   console.log(buckets);
//   for (key in map) {
//     buckets[map[key]].push(parseInt(key));
//   }
//   console.log(buckets);
//   const result = [];

//   for (let i = buckets.length - 1; i >= 0 && result.length < k; i--) {
//     if (buckets[i].length > 0) {
//       for (elem of buckets[i]) {
//         if (result.length < k) {
//           result.push(elem);
//         }
//       }
//     }
//   }
//   return result;
// }

// console.log(topK([1, 2, 1, 2, 1, 2, 3, 1, 3, 2, 5, 8, 5, 5, 2, 5, 5], 3));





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
