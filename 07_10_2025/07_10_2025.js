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

// selectionSort(a)
// console.log(a)

//practice --once more
// function selectionSort(array) {
//   let minIndex;
//   for (let i = 0; i < array.length; i++) {
//      minIndex = i;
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

// selectionSort(a);
// console.log(a);

//insertion sort
// function insertionSort(array) {
//   let item,j;
//   for (let i = 1; i < array.length; i++) {
//     item = array[i];
//     j = i - 1;
//     while (j >= 0 && array[j] > item) {
//       array[j + 1] = array[j];
//       j--;
//     }
//     array[j + 1] = item;
//   }
//   console.log(array)
// }
// const abc = [25, 24, 23, 22, 21];
// insertionSort(abc)
// console.log(abc)

//practice --once more
// function insertionSort(array) {
//   let temp, j;
//   for (let i = 1; i < array.length; i++) {
//     temp = array[i];
//     j = i - 1;
//     while (j >= 0 && array[j] > temp) {
//       array[j + 1] = array[j];
//       j--;
//     }
//     array[j + 1] = temp;
//   }
// }
// insertionSort(a);
// console.log(a)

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

const a = [30, 29, 28, 27, 26, 25];
selectionSort(a);
console.log(a);

//reverse the original array
function reverse(array) {
  let s = 0,
    e = array.length - 1;
  while (s < e) {
    let temp = array[s];
    array[s] = array[e];
    array[e] = temp;
    s++;
    e--;
  }
}
const b = [10, 9, 8, 7, 6, 5, 4, 3, 2, 1];
reverse(b);
console.log(b);



//recursive
function reverse2(array, s = 0, e = array.length - 1) {
   if (s > e) return;
  let temp = array[s];
  array[s] = array[e];
  array[e] = temp;
  reverse2(array, s + 1, e - 1);
}

const c = [10, 9, 8, 7, 6, 5];
reverse2(c)
console.log(c)
