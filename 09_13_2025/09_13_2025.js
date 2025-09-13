//sqrt
// function sqrt(n) {
//   let s = 1,
//     e = n,
//     result = 1;
//   while (s <= e) {
//     const m = Math.floor((s + e) / 2);
//     if (m * m === n) return m;
//     if (m * m > n) {
//       e = m - 1;
//     }
//     if (m * m < n) {
//       result = m;
//       s = m + 1;
//     }
//   }
//   return result;
// }
// console.log(sqrt(12))

//move zeros
// function moveZeros(array) {
//   let pos = 0;
//   for (let i = 0; i < array.length; i++) {
//     if (array[i] !== 0) {
//       let temp = array[i];
//       array[i] = array[pos];
//       array[pos] = temp;
//       pos++;
//     }
//   }
// }
// const a = [0, 1, 0, 3, 12];
// console.log(moveZeros(a))
// console.log(a)

//Remove Duplicates from Sorted Array
// function removeDuplicates(array) {
//   let pos = 1;
//   for (let i = 1; i < array.length; i++) {
//     if (array[i] !== array[i - 1]) {
//       array[pos] = array[i];
//       pos++;
//     }
//   }
//   return {
//     unique: pos,
//     array: array.slice(0, pos),
//   };
// }
// console.log(removeDuplicates([0,0,1,1,1,2,2,3,3,4]))

//merge sorted array
// function merge(arrA, arrB) {
//   let i = 0,
//     j = 0,
//     k = 0;
//   const merged = [];
//   while (i < arrA.length && j < arrB.length) {
//     if (arrA[i] >= arrB[j]) {
//       merged[k] = arrB[j];
//       k++;
//       j++;
//     } else {
//       merged[k] = arrA[i];
//       i++;
//       k++;
//     }
//   }
//   while (i < arrA.length) {
//     merged[k] = arrA[i];
//     k++;
//     i++;
//   }
//   while (j < arrB.length) {
//     merged[k] = arrB[j];
//     k++;
//     j++;
//   }
//   return merged;
// }
// const a = [20, 25, 27, 28];
// const b = [21, 22, 23, 30];

// console.log(merge(a,b))

//recursion
// function merge(arrA, arrB, mix = [], i = 0, j = 0, k = 0) {
//   if (mix.length === arrA.length + arrB.length) return mix;

//   if (i < arrA.length && j < arrB.length) {
//     if (arrA[i] >= arrB[j]) {
//       mix[k] = arrB[j];
//       return merge(arrA, arrB, mix, i, j + 1, k + 1);
//     } else {
//       mix[k] = arrA[i];
//       return merge(arrA, arrB, mix, i + 1, j, k + 1);
//     }
//   } else {
//     if (i < arrA.length) {
//       mix[k] = arrA[i];
//       return merge(arrA, arrB, mix, i + 1, j, k + 1);
//     } else {
//       mix[k] = arrB[j];
//       return merge(arrA, arrB, mix, i, j + 1, k + 1);
//     }
//   }
// }
// const a=[20,25,26,30]
// const b=[21,22,23,24,25,27,28,29]
// console.log(merge(a,b))

//modern way
// function merge(arrA, arrB) {
//   const mix = [];
//   let i = 0,
//     j = 0;
//   while (i < arrA.length && j < arrB.length) {
//     if (arrA[i] >= arrB[j]) {
//       mix.push(arrB[j]);
//       j++;
//     } else {
//       mix.push(arrA[i]);
//       i++;
//     }
//   }
//   return [...mix, ...arrA.slice(i), ...arrB.slice(j)];
// }
// const a = [22, 25, 27, 29];
// const b = [21, 23, 24, 26, 27, 30];
// console.log(merge(a, b));

//merge in place
// function mergeInPlace(nums1, m, nums2, n) {
//   let p1 = m - 1,
//     p2 = n - 1,
//     p = m + n - 1;
//   while (p1 >= 0 && p2 >= 0) {
//     if (nums1[p1] >= nums2[p2]) {
//       nums1[p] = nums1[p1];
//       p--;
//       p1--;
//     } else {
//       nums1[p] = nums2[p2];
//       p--;
//       p2--;
//     }
//   }
//   while (p2 >= 0) {
//     nums1[p] = nums2[p2];
//     p2--;
//     p--;
//   }
// }
// const nums1 = [1, 2, 3, 0, 0, 0],
//   m = 3,
//   nums2 = [2, 5, 6],
//   n = 3;

// mergeInPlace(nums1, m, nums2, n);
// console.log(nums1);

//pow
// function pow(x, n) {
//   let result = 1;
//   if (n < 0) {
//     x = 1 / x;
//     n = -n;
//   }
//   while (n !== 0) {
//     if (n % 2 !== 0) result = result * x;
//     x = x * x;
//     n = (n / 2) | 0;
//   }
//   return result;
// }
// console.log(pow(2,18))
// console.log(pow(2,13))
// console.log(pow(2,-2))

//recursion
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

// console.log(pow(2,18))
// console.log(pow(2,4))
// console.log(pow(2,-2))

//reverse

// function reverse(n) {
//   const max = 2147483647,
//     min = -2147483648,
//     truncatedMax = (max / 10) | 0,
//     truncatedMin = (min / 10) | 0;
//   let rev = 0;
//   while (n !== 0) {
//     const lastDigit = n % 10;
//     n = (n / 10) | 0;
//     if (rev > truncatedMax || (rev === truncatedMax && lastDigit >= max % 10))
//       return 0;
//     if (rev < truncatedMin || (rev === truncatedMin && lastDigit <= min % 10))
//       return 0;
//     rev = rev * 10 + lastDigit;
//   }
//   return rev;
// }
// console.log(reverse(-1234567898))
// console.log(reverse(234567898))

//two sum
// function twoSum(array, target) {
//   const map = {};
//   for (let i = 0; i < array.length; i++) {
//     if (map[target - array[i]] !== undefined) {
//       return [map[target - array[i]], i];
//     }
//     map[array[i]] = i;
//   }
// }
// console.log(twoSum([1, 3, 5, 4, 2, 8, 9], 14));
// console.log(twoSum([1, 3, 5, 4, 2, 8, 9], 12));
// console.log(twoSum([2,7,11,15], 9));

//return the most frequent number
// function mostFrequent(array) {
//   const map = {};
//   for (let i = 0; i < array.length; i++) {
//     if (map[array[i]] === undefined) {
//       map[array[i]] = 1;
//     } else {
//       map[array[i]]++;
//     }
//   }
//   const max = {
//     frq: 0,
//     number: 0,
//   };
//   for (const key in map) {
//     if (map[key] > max.frq) {
//       max.frq = map[key];
//       max.number = +key;
//     }
//   }
//   return max;
// }
// console.log(mostFrequent([1,2,25,8,9,4,2,5,8,8,9,4,8,4,6,4,6,4]))

//return the 2nd most frequent number
// function secondFreq(array) {
//   const map = {};
//   for (let i = 0; i < array.length; i++) {
//     if (map[array[i]] === undefined) {
//       map[array[i]] = 1;
//     } else {
//       map[array[i]]++;
//     }
//   }
//   const max = {
//     first: 0,
//     fFreq: 0,
//     second: 0,
//     freq: 0,
//   };
//   console.log(map)
//   for (const key in map) {
//     if (map[key] > max.fFreq) {
//       max.freq = max.fFreq;
//       max.second = max.first;
//       max.first = +key;
//       max.fFreq = map[key];
//     }
//   }
//   return max;
// }
// console.log(secondFreq([5, 8, 9,6,4,5,5,8]));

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
//   const buckets = new Array(array.length + 1).fill(undefined).map(() => []);
//   console.log(buckets);
//   for (const key in map) {
//     buckets[map[key]].push(parseInt(key));
//   }
//   console.log(buckets);
//   const result = [];
//   for (i = buckets.length - 1; i >= 0 && result.length < k; i--) {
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
// console.log(topK([1, 1, 1, 2, 2, 3,3,3], 2));

//linear Queue
// class LinearQueue {
//   constructor(size) {
//     this.items = [];
//     this.max = size;
//     this.currentLength = 0;
//   }
//   enqueue(value) {
//     if (this.currentLength === this.max) {
//       console.log("Queue is full!!");
//       return;
//     }
//     this.items[this.currentLength] = value;
//     this.currentLength++;
//   }
//   dequeue() {
//     if (this.currentLength === 0) {
//       console.log("Queue is already empty!!");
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
// const q = new LinearQueue(3);
// q.enqueue(15);
// q.enqueue(25);
// q.enqueue(35);
// q.enqueue(155)
// console.log(q.dequeue());
// console.log(q.dequeue());
// console.log(q);
// console.log(q.dequeue());
// console.log(q.dequeue());

//circular Queue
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
//       console.log("Queue is full!!");
//       return;
//     }
//     this.items[this.rear] = value;
//     this.rear = (this.rear + 1) % this.max;
//     this.count++;
//   }
//   dequeue() {
//     if (this.count === 0) {
//       console.log("Queue is empty!!")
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
// q.enqueue(12)
// q.enqueue(13)
// q.enqueue(14)
// q.enqueue(15)
// console.log(q)
// console.log(q.dequeue())
// console.log(q.dequeue())
// console.log(q)
// console.log(q.dequeue())
// console.log(q.dequeue())
// console.log(q)



var MyStack = function () {
  this.q1 = [];
};

MyStack.prototype.push = function (x) {
  this.q1.push(x);
};

MyStack.prototype.pop = function () {
  const size = this.q1.length;
  for (let i = 0; i < size - 1; i++) {
    this.q1.push(this.q1.shift());
  }
  return this.q1.shift();
};

MyStack.prototype.top = function () {
  const size = this.q1.length;
  for (let i = 0; i < size - 1; i++) {
    this.q1.push(this.q1.shift());
  }
  const topE = this.q1[0];
  this.q1.push(this.q1.shift());
  return topE;
};

MyStack.prototype.empty = function () {
  return this.q1.length === 0;
};
