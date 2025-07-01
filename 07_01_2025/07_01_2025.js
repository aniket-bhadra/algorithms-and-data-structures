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
//     if (array[i] !== array[minIndex]) {
//       let temp = array[i];
//       array[i] = array[minIndex];
//       array[minIndex] = temp;
//     }
//   }
// }

// const a=[64,25,12,22,11]
// selectionSort(a);
// console.log(a)

//insertion sort
// function insertionSort(array) {
//   let j, temp;
//   for (let i = 1; i < array.length; i++) {
//     temp = array[i];
//     j = i - 1;
//     while (j >= 0 && temp < array[j]) {
//       array[j + 1] = array[j];
//       j--;
//     }
//     console.log(j)
//     array[j + 1] = temp;
//   }
// }
// // const a = [7, 8, 5, 2, 4, 6, 3];
// const a=[1,2,3,4,5,6,7]
// console.log(insertionSort(a));
// console.log(a)

//insertion sort - practice
function insertionSort(array) {
  let temp, j;
  for (i = 1; i < array.length; i++) {
    temp = array[i];
    j = i - 1;
    while (j >= 0 && array[j] > temp) {
      array[j + 1] = array[j];
      j--;
    }
    array[j + 1] = temp;
  }
}
const a=[7,8,5,2,4,6,3]
insertionSort(a)
console.log(a)
