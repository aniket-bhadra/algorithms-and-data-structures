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
// const a=[5,1,3,4,29,10,9]
// console.log(quickSort(a))



//bubble sort
// function bubbleSort(array) {
//   const lastIndex = array.length - 1;
//   let swapped;
//   for (let i = 0; i <= lastIndex - 1; i++) {
//     swapped = false;
//     for (let j = 0; j <= lastIndex - 1 - i; j++) {
//       if (array[j] > array[j + 1]) {
//         let temp = array[j];
//         array[j] = array[j + 1];
//         array[j + 1] = temp;
//         swapped = true;
//       }
//     }
//     if (!swapped) break;
//   }
// }
// const a = [25, 24, 23, 22, 21, 20];
// bubbleSort(a);
// console.log(a);



//selection sort
// function selecionSort(array) {
//    let minIndex;
//    for (let i = 0; i < array.length; i++) {
//       minIndex = i;
//       for (let j = i + 1; j < array.length; j++) {
//       if (array[j] < array[minIndex]) {
//          minIndex = j;
//       }
//    }
//    if (minIndex !== i) {
//       let temp = array[i];
//       array[i] = array[minIndex];
//       array[minIndex] = temp;
//    }
// }
// }



// const a = [25, 24, 23, 22, 21, 20];
// selecionSort(a);
// console.log(a)

//insertion sort
// function insertionSort(array) {
//    let j, temp;
//   for (let i = 1; i < array.length; i++) {
//     temp = array[i];
//     j = i - 1;
//     while (j >= 0 && temp < array[j]) {
//        array[j + 1] = array[j];
//        j--;
//       }
//       array[j + 1] = temp;
//    }
// }

// const a = [25, 24, 23, 22, 21, 20];
// insertionSort(a);
// console.log(a)





//practice --once moe
//quick sort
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

console.log(quickSort([66,65,64,63,62,61]))