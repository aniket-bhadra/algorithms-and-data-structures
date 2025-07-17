//optimized quick sort

// function hybridQuickSort(array, low = 0, high = array.length - 1) {
//   if (low < high) {
//     if (high - low < 10) {
//       insertionSort(array, low, high);
//       return array;
//     }
//     let pi = partition(array, low, high);
//     hybridQuickSort(array, low, pi - 1);
//     hybridQuickSort(array, pi + 1, high);
//   }
//   return array;
// }
// function partition(array, low, high) {
//   const mid = Math.floor((high - low) / 2) + low;
//   if (array[mid] < array[low]) swap(array, mid, low);
//   if (array[high] < array[low]) swap(array, high, low);
//   if (array[high] < array[mid]) swap(array, high, low);
//   swap(array, mid, high);

//   let i = low - 1;
//   const pivot = array[high];
//   for (let j = low; j < high; j++) {
//     if (array[j] < pivot) {
//       i++;
//       swap(array, i, j);
//     }
//   }
//   swap(array, i, high);
//   return i + 1;
// }

// function insertionSort(array, low, high) {
//   let temp, j;
//   for (let i = low+1; i <= high; i++) {
//     temp = array[i];
//     j = i - 1;
//     while (j >= low && temp < array[j]) {
//       array[j + 1] = array[j];
//       j--;
//     }
//     array[j + 1] = temp;
//   }
// }

// function swap(array, low, high) {
//   [array[high], array[low]] = [array[low], array[high]];
// }
// const a=[15,14,13,12,11,10,9,8,7,6,5,4]
// console.log(hybridQuickSort(a))


//hybrid quick sort -practice-II

function hybridQuickSort(array, low = 0, high = array.length - 1) {
  if (low < high) {
    if (high - low < 10) {
      insertionSort(array, low, high);
      return array;
    }
    const pi = partition(array, low, high);
    hybridQuickSort(array, low, pi - 1);
    hybridQuickSort(array, pi + 1, high);
  }
  return array;
}

function partition(array, low, high) {
  const mid = Math.floor((high - low) / 2) + low;
  if (array[mid] < array[low]) swap(array, low, mid);
  if (array[high] < array[low]) swap(array, high, low);
  if (array[high] < array[mid]) swap(array, high, mid);
  swap(array, mid, high);
  let i = low - 1;
  const pivot = array[high];
  for (let j = low; j < high; j++) {
    if (array[j] < pivot) {
      i++;
      swap(array, i, j);
    }
  }
  swap(array, i + 1, high);
  return i + 1;
}

function insertionSort(array, low, high) {
  let j, temp;
  for (let i = low + 1; i <= high; i++) {
    temp = array[i];
    j = i - 1;
    while (j >= low && temp < array[j]) {
      array[j + 1] = array[j];
      j--;
    }
    array[j + 1] = temp;
  }
}

function swap(array, low, high) {
  [array[high], array[low]] = [array[low], array[high]];
}

const a = [18, 19, 11, 12, 11, 101, 9, 8, 7, 6, 65, 44];

console.log(hybridQuickSort([18, 19, 11, 12, 11, 101, 9, 8, 7, 6, 65, 44]));
