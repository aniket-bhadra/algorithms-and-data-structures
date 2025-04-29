function bubbleSort(array1) {
  n = array1.length;
  for (let i = 0; i < n - 1; i++) {
    for (let j = 0; j < n - 1 - i; j++) {
      if (array1[j] > array1[j + 1]) {
        let temp = array1[j];
        array1[j] = array1[j + 1];
        array1[j + 1] = temp;
      }
    }
  }
}
const arr=[30,29,28,27,26]
bubbleSort(arr)
console.log(arr)
