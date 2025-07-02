//bubble sort
function bubbleSort(array) {
  const lastIndex = array.length - 1;
  let alreadySorted;
  for (let i = 0; i <= lastIndex - 1; i++) {
    alreadySorted = true;
    for (let j = 0; j <= lastIndex - 1 - i; j++) {
      if (array[j] > array[j + 1]) {
        let temp = array[j];
        array[j] = array[j + 1];
        array[j + 1] = temp;
        alreadySorted = false;
      }
    }
    if (alreadySorted) break;
  }
}
const a1 = [30, 29, 28, 25, 26, 24];
bubbleSort(a1);
console.log(a1);

// selection sort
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

// const a=[30,29,28,25,26,24]
// selectionSort(a)
// console.log(a)

//insertion sort
function insertionSort(array) {
  let temp, j;
  for (let i = 1; i < array.length; i++) {
    temp = array[i];
    j = i - 1;
    while (j >= 0 && array[j] > temp) {
      array[j + 1] = array[j];
      j--;
    }
    array[j + 1] = temp;
  }
}

const a = [30, 29, 28, 25, 26, 24];
insertionSort(a);
console.log(a);
