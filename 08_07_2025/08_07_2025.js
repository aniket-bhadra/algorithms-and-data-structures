class Stack {
  constructor(size) {
    this.items = [];
    this.currentSize = 0;
    this.max = size;
  }
  push(newElem) {
    if (this.currentSize === this.max) {
      console.log("Stack overflow!!");
      return;
    }
    this.items[this.currentSize] = newElem;
    this.currentSize++;
  }
  pop() {
    if (this.currentSize === 0) {
      console.log("stack is empty!!!");
      return;
    }
    const removed = this.items[this.currentSize - 1];
    this.items.length = this.items.length - 1;
    this.currentSize--;
    return removed;
  }
  peek() {
    return this.items[this.currentSize - 1];
  }
}
const s1 = new Stack(3);
s1.push(20);
s1.push(30);
console.log(s1.peek());
s1.push(40);
s1.push(50);
console.log(s1);
console.log(s1.pop());
console.log(s1.pop());
console.log(s1);

//reverse an string with stack
// function reverse(str) {
//   const strArr = str.split("");
//   const s = new Stack(strArr.length);
//   for (let i = 0; i < strArr.length; i++) {
//     s.push(strArr[i]);
//   }
//   for (let i = 0; i < strArr.length; i++) {
//     strArr[i] = s.pop();
//   }
//   return strArr.join("");
// }
// console.log(reverse("hello"));

//linear Queue
// class LinearQueue {
//   constructor(size) {
//     this.items = [];
//     this.currentSize = 0;
//     this.max = size;
//   }
//   enqueue(newElem) {
//     if (this.currentSize === this.max) {
//       console.log("Queue is full");
//       return;
//     }
//     this.items[this.currentSize] = newElem;
//     this.currentSize++;
//   }
//   dequeue() {
//     if (this.currentSize === 0) {
//       console.log("Queue empty!!");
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
// const q1 = new LinearQueue(3);
// q1.enqueue(10);
// q1.enqueue(20);
// q1.enqueue(30);
// console.log(q1.dequeue());
// console.log(q1.dequeue());
// q1.enqueue(40);
// console.log(q1);

//circular queue
// class CircularQueue {
//   constructor(size) {
//     this.items = [];
//     this.max = size;
//     this.count = 0;
//     this.front = 0;
//     this.rear = 0;
//   }
//   enqueue(newElem) {
//     if (this.count === this.max) {
//       console.log("Queue is full!!");
//       return;
//     }
//     this.items[this.rear] = newElem;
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
// const q2= new CircularQueue(3)
// console.log(q2)
// q2.enqueue(10)
// q2.enqueue(20)
// q2.enqueue(30)
// console.log(q2)
// console.log(q2.dequeue())
// console.log(q2.dequeue())
// console.log(q2)
// q2.enqueue(40)
// console.log(q2)

//bubble sort
// function bubbleSort(array) {
//   const lastIndex = array.length - 1;
//   let sorted;
//   for (let i = 0; i <= lastIndex - 1; i++) {
//     sorted = true;
//     for (let j = 0; j <= lastIndex - 1 - i; j++) {
//       if (array[j] > array[j + 1]) {
//         let temp = array[j];
//         array[j] = array[j + 1];
//         array[j + 1] = temp;
//         sorted = false;
//       }
//     }
//     if (sorted) break;
//   }
// }
// const a=[24,23,22,21,20]
// bubbleSort(a)
// console.log(a)

//selection sort
// function selectionSort(array) {
//   let minIndex;
//   for (let i = 0; i < array.length; i++) {
//      minIndex = i;
//      for (let j = i + 1; j < array.length; j++) {
//         if (array[j] < array[minIndex]) {
//            minIndex = j;
//          }
//       }
//       if (minIndex !== i) {
//          let temp = array[i];
//          array[i] = array[minIndex];
//          array[minIndex] = temp;
//       }
//    }
// }

// const a=[24,23,22,21,20]
// selectionSort(a)
// console.log(a)

//insertion sort
// function inserstionSort(array) {
//    let j, temp;
//    for (let i = 1; i < array.length; i++) {
//       temp = array[i];
//       j = i - 1;
//       while (array[j] > temp && j >= 0) {
//          array[j + 1] = array[j];
//          j--;
//       }
//       array[j + 1] = temp;
//    }
// }

// const a=[24,23,22,21,20]
// inserstionSort(a)
// console.log(a)

//quick sort
// function QuickSort(array) {
//   if (array.length <= 1) return array;
//   let pivot = array[0];
//   const left = [];
//   const right = [];
//   for (let i = 1; i < array.length; i++) {
//      if (array[i] > pivot) {
//         right.push(array[i]);
//     } else {
//       left.push(array[i]);
//    }
// }
// return [...QuickSort(left), pivot, ...QuickSort(right)];
// }

// const a=[24,23,22,21,20]
// QuickSort(a)
// console.log(QuickSort(a))
// console.log(a)

//optimized Quick sort
function sort(array, low = 0, high = array.length - 1) {
  if (low < high) {
    const pi = partition(array, low, high);
    sort(array, low, pi - 1);
    sort(array, pi + 1, high);
  }
  return array;
}
function partition(array, low, high) {
  const mid = Math.floor((high - low) / 2) + low;
  if (array[mid] < array[low]) swap(array, low, mid);
  if (array[high] < array[low]) swap(array, low, high);
  if (array[high] < array[mid]) swap(array, mid, high);
  swap(array, mid, high);
  const pivot = array[high];
  let i = low - 1;
  for (let j = low; j < high; j++) {
    if (array[j] < pivot) {
      i++;
      swap(array, i, j);
    }
  }
  swap(array, i + 1, high);
  return i + 1;
}
function swap(array, low, high) {
  [array[high], array[low]] = [array[low], array[high]];
}

const a = [24, 23, 22, 21, 20];
sort(a);
console.log(a)
