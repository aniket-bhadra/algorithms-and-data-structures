//quick sort
// function quickSort(array) {
//   if (array.length <= 1) {
//     return array;
//   }
//   const pivot = array[0];
//   const left = [];
//   const right = [];
//   for (let i = 1; i < array.length; i++) {
//     if (pivot > array[i]) {
//       left.push(array[i]);
//     } else {
//       right.push(array[i]);
//     }
//   }
//   return [...quickSort(left), pivot, ...quickSort(right)];
// }
// const a=[5,2,9,3,6,1,8,7]
// console.log(quickSort(a))

//practice  --once more
// function quickSort(array) {
//   if (array.length <= 1) {
//     return array;
//   }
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
// console.log(quickSort([4, 9, 1, 6, 3, 10, 2, 7]));

//selection sort-- practice
// function selectionSort(array) {
//   let minIndex;
//   for (let i = 0; i < array.length; i++) {
//     minIndex = i;
//     for (let j = i + 1; j < array.length; j++) {
//       if (array[j] < array[minIndex]) {
//         minIndex = j;
//       }
//     }
//     if (minIndex !== i) {
//       let temp = array[i];
//       array[i] = array[minIndex];
//       array[minIndex] = temp;
//     }
//   }
// }

// const a=[50,49,48,47,46,45]
// selectionSort(a);
// console.log(a)

//insertion sort
function insertionSort(array) {
  let j, temp;
  for (let i = 1; i < array.length; i++) {
    temp = array[i];
    j = i - 1;
    while (j >= 0 && temp < array[j]) {
       array[j + 1] = array[j];
       j--;
      }
      array[j + 1] = temp;
   }
}

const a=[50,49,48,47,46,45]
insertionSort(a);
console.log(a)
