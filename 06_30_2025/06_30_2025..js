// class LinearQueue {
//   #items;
//   constructor(size) {
//     this.#items = [];
//     this.max = size;
//     this.currentSize = 0;
//   }
//   enqueue(value) {
//     if (this.currentSize === this.max) {
//       console.log("Queue is full!!");
//       return;
//     }
//     this.#items[this.currentSize] = value;
//     this.currentSize++;
//   }
//   dequeue() {
//     if (this.currentSize === 0) {
//       console.log("Queue is empty");
//       return;
//     }
//     const removed = this.#items[0];
//     for (let i = 0; i < this.#items.length; i++) {
//       this.#items[i] = this.#items[i + 1];
//     }
// this.#items.length= this.#items.length-1
//     this.currentSize--;
//     return removed;
//   }
// }
// const l1= new LinearQueue(3)

// l1.enqueue(10)
// l1.enqueue(20)
// l1.enqueue(30)
// l1.enqueue(40)
// console.log(l1.dequeue())
// console.log(l1.dequeue())
// console.log(l1.dequeue())
// l1.enqueue(40)
// console.log(l1.dequeue())

// class CircularQueue {
//   #item;
//   constructor(size) {
//     this.#item = [];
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
//     this.#item[this.rear] = value;
//     this.rear = (this.rear + 1) % this.max;
//     this.count++;
//   }
//   dequeue() {
//     if (this.count === 0) {
//       console.log("Queue empty");
//       return;
//     }
//     const removed = this.#item[this.front];
//     this.#item[this.front] = undefined;
//     this.front = (this.front + 1) % this.max;
//     this.count--;
//     return removed;
//   }
// }

// const q1= new CircularQueue(3)
// q1.enqueue(20)
// q1.enqueue(30)
// q1.enqueue(40)
// q1.enqueue(50)
// console.log(q1.dequeue())
// console.log(q1.dequeue())
// q1.enqueue(20)
// console.log(q1.dequeue())

//k frequency
// function topKFreq(array, k) {
//   const map = {};
//   for (let i = 0; i < array.length; i++) {
//     if (map[array[i]] !== undefined) {
//       map[array[i]]++;
//     } else {
//       map[array[i]] = 1;
//     }
//   }
//   console.log(map);
//   const bucketsArray = new Array(array.length + 1)
//     .fill(undefined)
//     .map(() => []);
//   console.log(bucketsArray);

//   for (const key in map) {
//     bucketsArray[map[key]].push(parseInt(key));
//   }
//   console.log(bucketsArray);
//   const result = [];
//   for (let i = bucketsArray.length - 1; i >= 0 && result.length < k; i--) {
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

// console.log(topKFreq([1, 1, 1, 2, 2, 3], 2));

//selection sort--practice
// function selectionSort(array) {
//   let minIndex;
//   for (let i = 0; i < array.length; i++) {
//     minIndex = i;
//     for (let j = i + 1; j < array.length; j++) {
//       if (array[j] < array[minIndex]) {
//         minIndex = j;
//       }
//     }
//     if (i !== minIndex) {
//       let temp = array[i];
//       array[i] = array[minIndex];
//       array[minIndex] = temp;
//     }
//   }
// }
// const a=[30,29,28,27,26,25]
// selectionSort(a);
// console.log(a)

//topK --practice once more
function topK(array,k) {
  const map = {};
  for (let i = 0; i < array.length; i++) {
    if (map[array[i]] !== undefined) {
      map[array[i]]++;
    } else {
      map[array[i]] = 1;
    }
  }
  console.log(map);
  const bucketsArray = new Array(array.length + 1)
    .fill(undefined)
    .map(() => []);
  console.log(bucketsArray);
  for (const key in map) {
    bucketsArray[map[key]].push(parseInt(key));
  }
  console.log(bucketsArray);
  const ans = [];
  for (let i = bucketsArray.length - 1; i >= 0 && ans.length < k; i--) {
    if (bucketsArray[i].length > 0) {
      for (const elem of bucketsArray[i]) {
        if (ans.length < k) {
          ans.push(elem);
        }
      }
    }
  }
}

console.log(topK([1, 2, 1, 2, 2, 3, 4, 4, 4, 5], 3));
