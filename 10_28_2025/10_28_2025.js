//bubble sort
// function bubbleSort(array) {
//   const lastIndex = array.length - 1;
//   let alreadySorted;
//   for (let i = 0; i <= lastIndex - 1; i++) {
//     alreadySorted = true;
//     for (let j = 0; j <= lastIndex - 1 - i; j++) {
//       if (array[j] > array[j + 1]) {
//         let temp = array[j];
//         array[j] = array[j + 1];
//         array[j + 1] = temp;
//         alreadySorted = false;
//       }
//     }
//     if (alreadySorted) break;
//   }
// }
// const a=[25,24,23,2,10,54,7,69,1,5,7,8]
// console.log(bubbleSort(a))
// console.log(a)

//selection sort
// function selectionSort(array) {
//   let minIndex;
//   for (let i = 0; i < array.length; i++) {
//     minIndex = i;
//     for (let j = i + 1; j < array.length; j++) {
//       if (array[minIndex] > array[j]) {
//         minIndex = j;
//       }
//     }
//     if (minIndex !== i) {
//       let temp = array[minIndex];
//       array[minIndex] = array[i];
//       array[i] = temp;
//     }
//   }
// }

// const a=[25,24,23,2,10,54,7,69,1,5,7,8]
// selectionSort(a)
// console.log(a)

//selection sort practice-II
// function selectionSort(array) {
//   let minIndex;
//   for (let i = 0; i < array.length; i++) {
//     minIndex = i;
//     for (let j = i + 1; j < array.length; j++) {
//       if (array[minIndex] > array[j]) {
//         minIndex = j;
//       }
//     }
//     if (i !== minIndex) {
//       let temp = array[minIndex];
//       array[minIndex] = array[i];
//       array[i] = temp;
//     }
//   }
// }

// const a=[25,24,23,2,10,54,7,69,1,5,7,8]
// selectionSort(a)
// console.log(a)

//selection sort practice -III desc order

// function selectionSort(array) {
//   let minIndex;
//   for (let i = 0; i < array.length; i++) {
//     minIndex = i;
//     for (let j = i + 1; j < array.length; j++) {
//       if (array[minIndex] < array[j]) {
//         minIndex = j;
//       }
//     }
//     if (i !== minIndex) {
//       let temp = array[minIndex];
//       array[minIndex] = array[i];
//       array[i] = temp;
//     }
//   }
// }

// const a=[25,24,23,2,10,54,7,69,1,5,7,8]
// selectionSort(a)
// console.log(a)

//insertion sort
// function insertionSort(array) {
//   let temp, j;
//   for (let i = 1; i < array.length; i++) {
//     j = i - 1;
//     temp = array[i];
//     while (j >= 0 && array[j] >= temp) {
//       array[j + 1] = array[j];
//       j--;
//     }
//     array[j + 1] = temp;
//   }
// }

// const a=[25,24,23,2,10,54,7,69,1,5,7,8]
// insertionSort(a)
// console.log(a)

//insertion sort practice- II

// function insertionSort(array) {
//   let temp, j;
//   for (let i = 1; i < array.length; i++) {
//     temp = array[i];
//     j = i - 1;
//     while (j >= 0 && array[j] >= temp) {
//       array[j + 1] = array[j];
//       j--;
//     }
//     array[j + 1] = temp;
//   }
// }

// const a=[25,24,23,2,10,54,7,69,1,5,7,8]
// insertionSort(a)
// console.log(a)

// insertion sort - III

// function insertionSort(array) {
//   let temp, j;
//   for (let i = 1; i < array.length; i++) {
//     temp = array[i];
//     j = i - 1;
//     while (j >= 0 && array[j] >= temp) {
//       array[j + 1] = array[j];
//       j--;
//     }
//     array[j + 1] = temp;
//   }
// }

// const a = [25, 24, 23, 2, 10, 54, 7, 69, 1, 5, 7, 8];
// insertionSort(a);
// console.log(a);

//insertion sort practice -- Iv -- desc order

function insertionSort(array) {
  let j, temp;
  for (let i = 1; i < array.length; i++) {
    j = i - 1;
    temp = array[i];
    while (j >= 0 && array[j] <= temp) {
      array[j + 1] = array[j];
      j--;
    }
    array[j + 1] = temp;
  }
}

const a=[25,24,23,2,10,54,7,69,1,5,7,8]
insertionSort(a)
console.log(a)
