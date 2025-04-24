//Given an integer array nums, move all 0's to the end of it while maintaining the relative order of the non-zero elements.
// function moveZeros(array1) {
//    let nextPos = 0;
//    for (let i = 0; i <= array1.length - 1; i++) {
//      if (array1[i] !== 0) {
//        let temp = array1[i];
//        array1[i] = array1[nextPos];
//        array1[nextPos] = temp;
//        nextPos++;
//      }
//    }
//    return array1;
//  }
//  console.log(moveZeros([0, 1, 0, 3, 12]));

//check the number is Armstrong Number or not
// function armstrongNumber(n) {
//   let originalNumber = n;
//   let countDigits = 0;
//   while (n !== 0) {
//     countDigits++;
//     n = (n / 10) | 0;
//   }
//   n = originalNumber;
//   let sum = 0;
//   while (n !== 0) {
//     let lastDigit = n % 10;
//     sum = sum + powerOfNumber(lastDigit, countDigits);
//     n = (n / 10) | 0;
//   }
//   return sum === originalNumber;
// }
// function powerOfNumber(number, power) {
//   let result = 1;
//   for (let i = 1; i <= power; i++) {
//     result = result * number;
//   }
//   return result;
// }
// console.log(armstrongNumber(1634))

//armstrong number in built fn
// function armstrongNumber(n) {
//   const originalNumber = n;
//   const countDigits = n.toString().length;
//   let sum = 0;
//   while (n !== 0) {
//     let lastDigit = n % 10;
//     sum = sum + Math.pow(lastDigit, countDigits);
//     n = (n / 10) | 0;
//   }
//   return sum === originalNumber;
// }
// console.log(armstrongNumber(1634));

//Max Consecutive Ones
// function maxConsecutiveOnes(array1) {
//   let finalcount = 0,
//     count = 0;
//   for (let i = 0; i <= array1.length - 1; i++) {
//     if (array1[i] === 1) {
//       count++;
//     } else {
//       finalcount = count > finalcount ? count : finalcount;
//       count = 0;
//     }
//   }
//   finalcount = count > finalcount ? count : finalcount;
//   return finalcount;
// }
// console.log(maxConsecutiveOnes([1, 1, 1, 0, 1, 1, 1]));

//practice-palindrome
// function palindrome(n) {
//   const originalNumber = n;
//   let reverse = 0;
//   while (n !== 0) {
//     let lastDigit = n % 10;
//     reverse = reverse * 10 + lastDigit;
//     n = (n / 10) | 0;
//   }
//   console.log(reverse);
//   return reverse === originalNumber;
// }
// console.log(palindrome(-121))

//practice -reverse an array--original array-
// function reverse(array1) {
//   let s = 0,
//     e = array1.length - 1;
//   while (s < e) {
//     let temp = array1[s];
//     array1[s] = array1[e];
//     array1[e] = temp;
//     s++;
//     e--;
//   }
// }

//recursive
// function arrayReverse(array1, s = 0, e = 0) {
//    if (e === 0) e = array1.length - 1;
//    if (s > e) return array1;
//    let temp = array1[s];
//    array1[s] = array1[e];
//    array1[e] = temp;
//    return arrayReverse(array1, s + 1, e - 1);
// }
// const array1=[22,33,44,55,6,7]
// arrayReverse(array1)
// console.log(array1)

//factorial
// function factorial(n) {
//   if (n == 1) return 1;
//   return factorial(n - 1) * n;
// }
// console.log(factorial(6))

//summation
// function print(n) {
//   if (n === 1) return 1;
//   return n + print(n - 1);
// }
// console.log(print(5))
// print(5);
