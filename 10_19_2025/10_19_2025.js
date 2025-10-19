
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
//       console.log("Queue is full!!");
//       return;
//     }
//     this.items[this.rear] = value;
//     this.rear = (this.rear + 1) % this.max;
//     this.count++;
//   }
//   dequeue() {
//     if (this.count === 0) {
//       console.log("Queue is empty!!!");
//       return;
//     }
//     const removed = this.items[this.front];
//     this.items[this.front] = undefined;
//     this.front = (this.front + 1) % this.max;
//     this.count--;
//     return removed;
//   }
// }
// q = new CircularQueue(3);
// q.enqueue(55);
// q.enqueue(60);
// q.enqueue(68);
// q.enqueue(5);

// console.log(q);
// console.log(q.dequeue());
// console.log(q.dequeue());

// console.log(q);
// q.enqueue(25)
// console.log(q)

// q.enqueue(65)
// console.log(q)

// // q.enqueue(99999)
// console.log(q.dequeue())
// console.log(q.dequeue())
// console.log(q.dequeue())

// console.log(q)
// q.enqueue(55)
// console.log(q)
// console.log(q.dequeue())

// console.log(q)
// q.dequeue()



//in place merge sort

function mergeSort(array, low = 0, high = array.length - 1) {
  if (low >= high) return array;
  const m = Math.floor((low + high) / 2);
  mergeSort(array, low, m);
  mergeSort(array, m + 1, high);
  merge(array, low, m, high);
}
function merge(array, low, mid, high) {
  let left = low;
  let right = mid + 1;
  if (array[mid] < array[right]) {
    return;
  }
  while (left <= mid && right <= high) {
    if (array[left] < array[right]) {
      left++;
    } else {
      let value = array[right];
      let index = right;
      while (index !== left) {
        array[index] = array[index - 1];
        index--;
      }
      array[left] = value;
      left++;
      right++;
      mid++;
    }
  }
}

mergeSort(o)
console.log(o)


function check(array) {
  const len = array.length;
  let count = 1;
  for (let i = 1; i < len * 2; i++) {
    if (array[(i - 1) % len] <= array[i % len]) {
      count++;
      if (count === len) return true;
    } else {
      count = 1;
    }
  }
  return false;
}
console.log(check([2, 1, 3, 4]));
console.log(check([3, 4, 5, 1, 2]));
