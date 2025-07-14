//quick Sort --practiced
// function quickSort(array) {
//   if (array.length <= 1) return array;
//   const pivot = array[0];
//   const left = [];
//   const right = [];
//   for (let i = 1; i < array.length; i++) {
//     if (pivot < array[i]) {
//       right.push(array[i]);
//     } else {
//       left.push(array[i]);
//     }
//   }
//   return [...quickSort(left), pivot, ...quickSort(right)];
// }
// console.log(quickSort([8, 5, 2, 9, 1, 6, 3, 7]))

//practice one more
// function quickSort(array) {
//   if (array.length <= 1) return array;
//   const pivot = array[0];
//   const left = [];
//   const right = [];
//   for (let i = 1; i < array.length; i++) {
//     if (pivot < array[i]) {
//       right.push(array[i]);
//     } else {
//       left.push(array[i]);
//     }
//   }
//   return [...quickSort(left), pivot, ...quickSort(right)];
// }
// console.log(quickSort([25, 24, 23, 22,21]));

//once more

// function quickSort(array) {
//   if (array.length <= 1) return array;
//   const pivot = array[0];
//   const left = [];
//   const right = [];
//   for (let i = 1; i < array.length; i++) {
//     if (pivot < array[i]) {
//       right.push(array[i]);
//     } else {
//       left.push(array[i]);
//     }
//   }
//   return [...quickSort(left), pivot, ...quickSort(right)];
// }
// console.log(quickSort([4, 9, 1, 6, 3, 10, 5, 2, 7]));

// one more

function quickSort(array) {
  if (array.length <= 1) return array;
  const pivot = array[0];
  const left = [];
  const right = [];
  for (let i = 1; i < array.length; i++) {
    if (pivot < array[i]) {
      right.push(array[i]);
    } else {
      left.push(array[i]);
    }
  }
  return [...quickSort(left), pivot, ...quickSort(right)];
}
console.log(quickSort([9,8,5,6]))

// 1. for already sorted subarray recursive calls happening which leads to more operations even if subarray is sorted

// 2. Because of left,right arrays space complexity is O(n²) **AND** call stack adds O(n) more space

// 3.  - because of too many recursive calls there is risk of stack overflow

//why space complexity is O(n²)?
// **Call stack = O(n):** ✅ for each element recursive calls happening and each recursive call adds a function on stack, so O(n)

// **For left,right:** ✅ 
// - n=3: stores 3 elements
// - n=4: stores 6 elements  
// - n=5: stores 10 elements
// - n=1000, stores ~499,500 elements which is very close to n²/2 = 500,000.
// **The larger n becomes, the closer the actual element count gets to exactly n²/2.**
// **So for n it's taking n²/2 space which = O(n²) (ignoring constant)** ✅

// **Total space complexity = O(n) + O(n²) = O(n²)**

//time complexity O(n²)?

// **Time complexity is O(n²) because if 4 elements then 1st level loop runs 3 times = 3 operations, level 2 loop runs 2 times = 2 operations, level 3 loop runs 1 time = 1 operation, level 4 returns immediately. So total for n=4 is 6 operations. Same way for n=5 = 10 operations. Totaling each level operations, for n=1000 = ~499,500 operations total across all levels, which is very close to n²/2 = 500,000. That's O(n²).**


// **complexity:**

// **Worst case (sorted array):**
// - **Time:** n recursion levels × n loop work in each recursion level = O(n²)
// - **Space:** n recursion levels × n memory slots used across all recursion levels (left/right arrays) + O(n) call stack = O(n²)

// **Average case (balanced splits):**
// - **Time:** log n recursion levels × loop work in each recursion level = O(n log n)
// - **Space:** log n recursion levels × memory slots used across all recursion levels (left/right arrays) + O(log n) call stack = O(n log n)

// **Key insight:** The loop always does O(n) work and uses O(n) memory per level - what changes is the number of recursion levels (n vs log n).

