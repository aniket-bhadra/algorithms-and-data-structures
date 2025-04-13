//sum of of digits
// function sumOfDigits(n) {
//   let sum = 0;
//   while (n >= 1) {
//     sum = sum + (n % 10);
//     //  n = Math.floor(n / 10);
//     n = (n / 10) | 0;
//   }
//   return sum;
// }
// console.log(sumOfDigits(444));

//count the number of digits
// function countNoOfDigits(n) {
//   let total = 0;
//   //   n = Math.abs(n);
//   if (n < 0) n = -n;
//   while (n >= 1) {
//     n = n / 10;
//     total++;
//   }
//   return total;
// }
// console.log(countNoOfDigits(-12567));

// function isPalindrome(n) {
//   let original = n;
//   let reverse = 0;
//   while (n > 0) {
//     let lastDigit = n % 10;
//     reverse = reverse * 10 + lastDigit;
//     n = (n / 10) | 0;
//   }
//   console.log(reverse)
//   if (original === reverse) return true;
//   else return false;
// }
// console.log(isPalindrome(-1234))

// function isPalindrome(n, original = n, reverse = 0) {
//   if (n === 0) {
//     if (original === reverse) return true;
//     else return false;
//   }
//   let lastDigit = n % 10;
//   reverse = reverse * 10 + lastDigit;

//   return isPalindrome((n / 10) | 0, original, reverse);
// }
// console.log(isPalindrome(1234))

// function fibon(n) {
//   const array1 = [0, 1];
//   for (let i = 2; i <= n; i++) {
//     array1[i] = array1[i - 1] + array1[i - 2];
//   }
//   return array1[n];
// }
// console.log(fibon(5))

// function fib(n) {
//   if (n < 2) return n;
//   let prev = 0,
//     curr = 1,
//     next = 0;
//   for (let i = 2; i <= n; i++) {
//     next = prev + curr;
//     prev = curr;
//     curr = next;
//   }
//   return next;
// }
// console.log(fib(8))

//finding missing number problem
// function findingMissingNumber(array1) {
//   let summation = 0;
//   for (let i = 0; i <= array1.length - 1; i++) {
//     summation = summation + array1[i];
//   }
//   const length = array1.length;
//   const expectedSummation = (length * (length + 1)) / 2;

//   return expectedSummation - summation;
// }
// console.log(findingMissingNumber([0, 1]));

// function squareRoot(n) {
//   if (n === 1 || n === 0) return n;
//   for (let i = 1; i <= n; i++) {
//     if (i * i > n) {
//       return i - 1;
//     }
//   }
// }

// console.log(squareRoot(16))

// function squareRoot(n) {
//   let s = 0,
//     e = n,
//     m = 0,
//     result = 0;
//   while (s <= e) {
//     m = (s + e) >> 1;
//     if (m * m === n) return m;
//     else if (m * m > n) {
//       e = m - 1;
//     } else {
//       result = m;
//       s = m + 1;
//     }
//   }
//   return result;
// }
// console.log(squareRoot(20))

// function squareRoot(n, s = 1, e = 0, r = 0) {
//   if (e === 0) e = n;
//   let m = (s + e) >> 1;
//   if (m * m === n) return m;
//   if (s > e) {
//     return r;
//   }
//   if (m * m > n) {
//     return squareRoot(n, s, m - 1, r);
//   }
//   if (m * m < n) {
//     r = m;
//     return squareRoot(n, m + 1, e, r);
//   }
// }
// console.log(squareRoot(20))

//fizzbuzz
function fizzbuzz(n) {
  const array1 = [];
  for (let i = 1; i <= n; i++) {
    if (i % 3 == 0 && i % 5 == 0) {
      array1[i - 1] = "fizzbuzz";
    }else if (i % 3 === 0) {
      array1[i - 1] = "fizz";
    } else if (i % 5 == 0) {
      array1[i - 1] = "buzz";
    } else {
      array1[i - 1] = i + "";
    }
  }
  return array1;
}
console.log(fizzbuzz(15));

// function findingBiggestNumber(array1, i = 0, biggestNumber = 0) {
//   if (i > array1.length - 1) return biggestNumber;
//   if (biggestNumber > array1[i]) {
//     return findingBiggestNumber(array1, i + 1, biggestNumber);
//   } else {
//     return findingBiggestNumber(array1, i + 1, array1[i]);
//   }
// }
// console.log(findingBiggestNumber(array))