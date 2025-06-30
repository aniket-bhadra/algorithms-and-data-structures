//selection sort
// function selectionSort(array) {
//   let minIndex;
//   for (let i = 0; i < array.length; i++) {
//     minIndex = i;
//     for (let j = i + 1; j < array.length; j++) {
//       if (array[j] < array[minIndex]) {
//         minIndex = j;
//       }
//     }
//     let temp = array[minIndex];
//     array[minIndex] = array[i];
//     array[i] = temp;
//   }
// }
// selectionSort(a);
// console.log(a);

//practice--once more
// function selectionSort(array) {
//   let minIndex;
//   for (let i = 0; i < array.length; i++) {
//     minIndex = i;
//     for (let j = i + 1; j < array.length; j++) {
//       if (array[j] < array[minIndex]) {
//         minIndex = j;
//       }
//     }
//     let temp = array[i];
//     array[i] = array[minIndex];
//     array[minIndex] = temp;
//   }
// }

// const a = [64, 25, 12, 22, 11];
// selectionSort(a);
// console.log(a);

//practice-II
// function selectionSort(array) {
//   let min;
//   for (let i = 0; i < array.length; i++) {
//     min = i;
//     for (let j = i + 1; j < array.length; j++) {
//       if (array[j] < array[min]) {
//         min = j;
//       }
//     }
//     let temp = array[i];
//     array[i] = array[min];
//     array[min] = temp;
//   }
// }

// const array = [26, 25, 24, 23, 22, 21];
// selectionSort(array);
// console.log(array);

//selection sort optimized
function selectionSort(array) {
  let minIndex;
  for (let i = 0; i < array.length; i++) {
    minIndex = i;
    for (let j = i + 1; j < array.length; j++) {
      if (array[j] < array[minIndex]) {
        minIndex = j;
      }
    }
    if (i !== minIndex) {
      let temp = array[i];
      array[i] = array[minIndex];
      array[minIndex] = temp;
    }
  }
}
const a = [60, 59, 58, 57, 56, 55, 54, 5352];
selectionSort(a);
console.log(a);
const b=[25,24,23,22,21]
selectionSort(b)
console.log(b)