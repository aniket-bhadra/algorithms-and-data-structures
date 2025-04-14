// // const array = [15, 55, 88, 66, 99];
// // console.log(array.indexOf(88));
// // console.log(array.includes(888));
// // console.log(array.splice(1, 2, 22, 77, "ggg"));
// // console.log(array);
// // console.log(array.slice(0, 5));
// // console.log(structuredClone(array));

// //is 2 array equal
// // const a = [1, 2, 3,5];
// // const b = [1, 2, 3,4];
// // function checkingArrayEqual(array1, array2) {
// //   //   if (array1.length !== array2.length) return false;
// //   //   for (let i = 0; i <= array1.length - 1; i++) {
// //   //     if (array1[i] !== array2[i]) return false;
// //   //   }
// //   //   return true;
// //   return (
// //     array1.length === array2.length && array1.every((e, i) => e === array2[i])
// //   );
// // }

// // function checkingArrayEqual(array1, array2, i = 0) {
// //   if (array1.length !== array2.length) return false;
// //   if (array1[i] !== array2[i]) return false;
// //   if (i > array1.length - 1) return true;
// //   return checkingArrayEqual(array1, array1, i + 1);
// // }
// // console.log(checkingArrayEqual(a, b));

// // const a = [-6, 1, -8, 4, 66, 10];
// // const sortedArrayAsdc = a.sort();
// // console.log(sortedArrayAsdc);
// // const sortedArrayDesc = a.sort((x, y) => y - x);
// // console.log(sortedArrayDesc)
// const a = [-6, 1, -8, 4, 66, 10];

// // a.sort((x, y) => {
// //   console.log(`Comparing ${x} vs ${y}`);
// //   return y - x;
// // });

// console.log(a.reverse());

// const b=[1,2,[5,6],[[88,99]]]
// console.log(b.flat(3))

// //to copy arrray- const a=[...b] or const a = [].concat(b) or const a= originalArray.slice()
// //to add 2 array = const c= [..a,..b], or const c = a.concat(b,6)
// //but all of this are swallo copy and sawloo additon
// //deep copy & deep addiotn-
// //copy- const a= structureClone(b)
// //add- const c= strucreClone([...a,...b]), const d= structureClone(a.concat(b,6))

const a = [1, 2, 3];
// function insertAtTheEnd(array1, n) {
//   array1[array1.length - 1 + 1] = n;
//   return array1;
// }
// console.log(insertAtTheEnd(a,6))

function insertAtTheBeginning(array1,n){
   return array1
}
console.log(insertAtTheBeginning(a,4))