const arrayA = [12, 13, 44, 55, 66, 77, 88, 99];
const arrayB = [22, 33, 46, 56];
// const data = [];
// let a1 = 0,
//   a2 = 0,
//   d = 0;
// while (d <= arrayA.length - 1 && d <= arrayB.length - 1) {
//   if (arrayA[a1] < arrayB[a2]) {
//     data[d] = arrayA[a1];
//     a1++;
//   } else {
//     data[d] = arrayB[a2];
//     a2++;
//   }
//   d++;
// }
// while (d <= arrayA.length - 1) {
//   data[d] = arrayA[a1];
//   a1++;
//   d++;
// }
// console.log(data);

//merge the array
// function merge(array1, array2) {
//   let mergedArray = [];
//   for (let i = 0; i <= array1.length - 1; i++) {
//     mergedArray[i] = array1[i];
//   }
//   for (let i = 0; i <= array2.length - 1; i++) {
//     mergedArray[array1.length + i] = array2[i];
//   }
//   return mergedArray;
// }
// function merge(array1, array2, i = 0, mergedArray = []) {
//   const totalLength = array1.length + array2.length;
//   if (i > totalLength - 1) {
//     return mergedArray;
//   }
//   if (i <= array1.length - 1) {
//     mergedArray[i] = array1[i];
//   } else {
//     mergedArray[i] = array2[i - array1.length];
//   }
//   return merge(array1,array2,i+1,mergedArray)
// }
// console.log(merge([11,22,33,44],[55,66,77,88]))
