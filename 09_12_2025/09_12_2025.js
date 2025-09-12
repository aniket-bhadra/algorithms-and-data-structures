//second most frequent element in array

// function freq2(array) {
//   const map = {};
//   for (let i = 0; i < array.length; i++) {
//     if (map[array[i]] !== undefined) {
//       map[array[i]]++;
//     } else {
//       map[array[i]] = 1;
//     }
//   }
//   console.log(map);
//   const max = {
//     max: 0,
//     secondMax: 0,
//     maxNumber: 0,
//     sNumber: 0,
//   };
//   for (key in map) {
//     if (map[key] > max.max) {
//       max.secondMax = max.max;
//       max.sNumber = max.maxNumber;
//       max.maxNumber = +key;
//       max.max = map[key];
//     }
//   }
//   return max;
// }

// console.log(freq2([1, 5, 8, 9, 6, 6, 7, 6, 5]));

//reverse
// function reverse(n) {
//   const max = 2147483647,
//     min = -2147483648,
//     truncatedMax = max / 10,
//     truncatedMin = min / 10;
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
//   return rev;
// }
// console.log(reverse(8957897585))
// console.log(reverse(-9578975585))

//pow--recursive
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
// console.log(pow(2,-2))

//topK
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

//   for (const key in map) {
//     buckets[map[key]].push(parseInt(key));
//   }

//   console.log(buckets);
//   const result = [];
//   for (let i = buckets.length - 1; i >= 0 && result.length < k; i--) {
//     if (buckets[i].length > 0) {
//       for (const elem of buckets[i]) {
//         if (result.length < k) {
//           result.push(elem);
//         }
//       }
//     }
//   }
//   return result;
// }

// console.log(topK([1, 2, 1, 2, 1, 2, 3, 1, 3, 2], 2));
// console.log(topK([1,1,1,2,2,3], 2));

//stack

// class Stack {
//   constructor(size) {
//     this.size = size;
//     this.items = [];
//     this.currentLength = 0;
//   }
//   push(element) {
//     if (this.currentLength === this.size) {
//       console.log("stack overflow!!");
//       return;
//     }
//     this.items[this.currentLength] = element;
//     this.currentLength++;
//   }
//   pop() {
//     if (this.currentLength === 0) {
//       console.log("stack is empty!!!");
//       return;
//     }
//     const removed = this.items[this.currentLength-1];
//     this.items.length = this.items.length - 1;
//     this.currentLength--;
//     return removed;
//   }
// }
// const s1= new Stack(3)
// s1.push(10)
// s1.push(20)
// s1.push(30)
// s1.push(40)

// console.log(s1)
// console.log(s1.pop())
// console.log(s1.pop())
// console.log(s1.pop())
// s1.push(99)
// console.log(s1)

//linear queue
// class LinearQueue {
//   constructor(size) {
//     this.items = [];
//     this.max = size;
//     this.currentLength = 0;
//   }
//   enqueue(value) {
//     if (this.currentLength === this.max) {
//       console.log("Queue is full!!!");
//       return;
//     }
//     this.items[this.currentLength] = value;
//     this.currentLength++;
//   }
//   dequeue() {
//     if (this.currentLength === 0) {
//       console.log("Queue is empty!!");
//       return;
//     }
//     const removed = this.items[0];
//     for (let i = 0; i < this.items.length; i++) {
//       this.items[i] = this.items[i + 1];
//     }
//     this.items.length = this.items.length - 1;
//     this.currentLength--;
//     return removed;
//   }
// }

// q= new LinearQueue(3)
// q.enqueue(5)
// q.enqueue(51)
// q.enqueue(52)
// q.enqueue(53)
// console.log(q)

// console.log(q.dequeue())
// console.log(q.dequeue())
// console.log(q.dequeue())
// console.log(q.dequeue())
// console.log(q)
// q.enqueue(999)
// console.log(q)

//circular queue

class CircularQueue {
  constructor(size) {
    this.items = [];
    this.max = size;
    this.count = 0;
    this.front = 0;
    this.rear = 0;
  }
  enqueue(value) {
    if (this.count === this.max) {
      console.log("Queue is full!!");
      return;
    }
    this.items[this.rear] = value;
    this.rear = (this.rear + 1) % this.max;
    this.count++;
  }
  dequeue() {
    if (this.count === 0) {
      console.log("Queue is empty!!!");
      return;
    }
    const removed = this.items[this.front];
    this.items[this.front] = undefined;
    this.front = (this.front + 1) % this.max;
    this.count--;
    return removed;
  }
}
q = new CircularQueue(3);
q.enqueue(55);
q.enqueue(60);
q.enqueue(68);
q.enqueue(5);

console.log(q);
console.log(q.dequeue());
console.log(q.dequeue());

console.log(q);
q.enqueue(25)
console.log(q)

q.enqueue(65)
console.log(q)

// q.enqueue(99999)
console.log(q.dequeue())
console.log(q.dequeue())
console.log(q.dequeue())

console.log(q)
q.enqueue(55)
console.log(q)
console.log(q.dequeue())

console.log(q)
q.dequeue()