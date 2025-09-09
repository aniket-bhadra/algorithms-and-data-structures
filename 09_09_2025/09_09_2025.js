//palindrome number
// function palindrome(number) {
//   let r = 0;
//   let n = number;
//   while (n > 0) {
//     const lastDigit = n % 10;
//     r = r * 10 + lastDigit;
//     n = Math.floor(n / 10);
//   }
//   return r === number;
// }
// console.log(palindrome(555))

//p2

// function palindrome(n) {
//   let result = 0;
//   let number = n;
//   while (number > 0) {
//     const lastDigit = number % 10;
//     result = result * 10 + lastDigit;
//     number = Math.floor(number / 10);
//   }
//   return n === result;
// }
// console.log(palindrome(5554))

//fibonacci
// function fibon(n) {
//   const array = [0, 1];
//   for (let i = 2; i <= n; i++) {
//     array[i] = array[i - 1] + array[i - 2];
//   }
//   return {
//     series: array,
//     number: array[n],
//   };
// }
// console.log(fibon(5))

//recursive
// function fibon(n, memory = {}) {
//   if (n === 1 || n === 0) return n;
//   if (memory[n] !== undefined) return memory[n];
//   memory[n] = fibon(n - 1) + fibon(n - 2);
//   return memory[n];
// }
// console.log(fibon(8))

//old way

// function fibon(n) {
//   let prev = 0,
//     curr = 1,
//     next = 0;
//   for (let i = 2; i <= n; i++) {
//     next = prev + curr;
//     prev = curr;
//     curr = next;
//   }
//   return curr;
// }
// console.log(fibon(6))

//missing number
// function missingNumber(array) {
//   let sum = 0;
//   for (let i = 0; i < array.length; i++) {
//     sum = sum + array[i];
//   }
//   const length = array.length;
//   const total = Math.floor((length * (length + 1)) / 2);
//   return total - sum;
// }
// console.log(missingNumber([3,0,1]))
// console.log(missingNumber([0,1]))

//power of 2

// function powerOfTwo(n) {
//   if (n < 1) return false;
//   return (n & (n - 1)) === 0;
// }
// console.log(powerOfTwo(0));

//count odd number in interval range
// function count(low, high) {
//   return (
//     Math.floor((high - low) / 2) + (high % 2 !== 0 || low % 2 !== 0 ? 1 : 0)
//   );
// }

// console.log(count(8,10))

//p2
// function count(low, high) {
//   return (
//     Math.floor((high - low) / 2) + (high % 2 !== 0 || low % 2 !== 0 ? 1 : 0)
//   );
// }

// console.log(count(7,11));

//p3
// function count(low, high) {
//   return (
//     Math.floor((high - low) / 2) + (low % 2 !== 0 || high % 2 !== 0 ? 1 : 0)
//   );
// }

// console.log(count(7,11))

//fizzbuzz
// function fizzbuzz(n) {
//   const result = [];
//   for (let i = 1; i <= n; i++) {
//     if (i % 3 === 0 && i % 5 === 0) {
//       result[i - 1] = "fizzbuzz";
//     } else if (i % 3 === 0) {
//       result[i - 1] = "fizz";
//     } else if (i % 5 === 0) {
//       result[i - 1] = "buzz";
//     } else {
//       result[i - 1] = i + "";
//     }
//   }
//   return result;
// }
// console.log(fizzbuzz(15));

//p2
// function fizzbuzz(n) {
//   const result = [];
//   for (let i = 1; i <= n; i++) {
//     if (i % 3 === 0 && i % 5 === 0) {
//       result[i - 1] = "fizzbuzz";
//     } else if (i % 3 === 0) {
//       result[i - 1] = "fizz";
//     } else if (i % 5 === 0) {
//       result[i - 1] = "buzz";
//     } else {
//       result[i - 1] = i + "";
//     }
//   }
//   return result;
// }
// console.log(fizzbuzz(15))

//reverse an integer

// function reverse(n) {
//   let result = 0;
//   let neg;
//   //   if (n < 0) {
//   //     n = -n;
//   //     neg = true;
//   //   }
//   while (n !== 0) {
//     const lastDigit = n % 10;
//     result = result * 10 + lastDigit;
//     n = Math.floor(n / 10);
//   }
//   //   return neg ? -result : result;
//   return result;
// }
// console.log(reverse(-256));

//reverse
// function reverse(n) {
//   let rev = 0;
//   let sign = 1;
//   if (n < 0) {
//     n = -n;
//     sign = -1;
//   }

//   while (n !== 0) {
//     const lastDigit = n % 10;
//     rev = rev * 10 + lastDigit;
//     n = Math.floor(n / 10);
//   }
//   return rev * sign;
// }
// console.log(reverse(-256));

// problem:7

// function reverse(n) {
//   const max = 2147483647,
//     min = -2147483648;
//   const truncatedMax = Math.floor(max / 10);
//   const truncatedMin = Math.floor(min / 10);
//   let rev = 0;
//   while (n !== 0) {
//     const lastDigit = n % 10;
//     n = (n / 10) | 0;
//     if (rev > truncatedMax || (rev === truncatedMax && lastDigit > max % 10))
//       return 0;
//     if (rev < truncatedMin || (rev === truncatedMin && lastDigit < min % 10))
//       return 0;
//     rev = rev * 10 + lastDigit;
//   }
//   return rev;
// }

// console.log(reverse(-125));

//reverse without floor
// function reverse(n) {
//   let rev = 0;
//   while (n !== 0) {
//     let lastDigit = n % 10;
//     rev = rev * 10 + lastDigit;
//     n = (n / 10) | 0;
//   }
//   return rev;
// }
// console.log(reverse(-25));

//problem:7- p2
// function reverse(n) {
//   const max = 2147483647,
//     min = -2147483648;
//   const truncatedMax = (max / 10) | 0,
//     truncatedMin = (min / 10) | 0;
//   let rev = 0;
//   while (n !== 0) {
//     const lastDigit = n % 10;
//     n = (n / 10) | 0;
//     if (rev > max || (rev === max && lastDigit > max % 10)) return 0;
//     if (rev < min || (rev === min && lastDigit < min % 10)) return 0;
//     rev = rev * 10 + lastDigit;
//   }
//   return rev;
// }

// console.log(reverse(-21457681688))

//p3 problem:7

// function reverse(n) {
//   const max = 2147483647,
//     min = -2147483648;
//   const truncatedMax = (max / 10) | 0;
//   const truncatedMin = (min / 10) | 0;
//   let rev = 0;
//   while (n !== 0) {
//     const lastDigit = n % 10;
//     n = (n / 10) | 0;
//     if (rev > truncatedMax || (rev === truncatedMax && lastDigit > max % 10))
//       return 0;
//     if (rev < truncatedMin || (rev === truncatedMin && lastDigit < min % 10))
//       return 0;
//     rev = rev * 10 + lastDigit;
//   }
//   return rev;
// }
// console.log(reverse(-2568989888))

//linear search
// function linearSearch(array, target) {
//   for (let i = 0; i < array.length; i++) {
//     if (target === array[i]) return i;
//   }
//   return -1;
// }
const a = [55, 66, 77, 88, 99, 102, 103];
// console.log(linearSearch(a,888))

//recursive
// function linearSearch(array, target, i = 0) {
//   if (i === array.length) return -1;
//   if (target === array[i]) return i;
//   return linearSearch(array, target, i + 1);
// }
// console.log(linearSearch(a,887))

//binary search
// function binarySearch(array, target) {
//   let s = 0,
//     e = array.length - 1;
//   while (s <= e) {
//     const m = Math.floor((s + e) / 2);
//     if (target === array[m]) return m;
//     if (target > array[m]) {
//       s = m + 1;
//     }
//     if (target < array[m]) {
//       e = m - 1;
//     }
//   }
//   return -1;
// }
// console.log(binarySearch(a, 888));

//recursive
// function binarySearch(array, target, s = 0, e = array.length - 1) {
//   if (s > e) return -1;
//   const m = Math.floor((e - s) / 2) + s;
//   if (target === array[m]) return m;
//   if (target > array[m]) {
//     return binarySearch(array, target, m + 1, e);
//   }
//   if (target < array[m]) {
//     return binarySearch(array, target, s, m - 1);
//   }
// }
// console.log(binarySearch(a,777))

//sqrt

// function sqrt(n) {
//   let s = 1,
//     e = n;
//   let result = 1;
//   while (s <= e) {
//     const m = Math.floor((s + e) / 2);
//     if (m * m === n) return m;
//     if (m * m > n) {
//       e = m - 1;
//     }
//     if (m * m < n) {
//       result = m;
//       s = m + 1;
//     }
//   }
//   return result;
// }
// console.log(sqrt(30));

//recursive

// function sqrt(n, s = 1, e = n, result = 1) {
//   if (s > e) return result;
//   const m = Math.floor((s + e) / 2);
//   if (m * m === n) return m;
//   if (m * m > n) {
//     return sqrt(n, s, m - 1, result);
//   }
//   if (m * m < n) {
//     result = m;
//     return sqrt(n, m + 1, e, result);
//   }
// }
// console.log(sqrt(10))

//pow

// function pow(x, n) {
//   let result = 1;
//   while (n !== 0) {
//     if (n % 2 !== 0) result = result * x;
//     x = x * x;
//     n = (n / 2) | 0;
//   }
//   return result;
// }
// console.log(pow(2, -15));

//recursive
// function pow(x, n, result = 1) {
//   if (n === 0) return result;
//   if (n % 2 !== 0) result = result * x;
//   x = x * x;
//   n = (n / 2) | 0;
//   return pow(x, n, result);
// }
// console.log(pow(2.10,3))

//pow for -ve numbers
// function pow(x, n) {
//   if (n < 0) {
//     x = 1 / x;
//     n = -n;
//   }
//   let result = 1;
//   while (n !== 0) {
//     if (n % 2 !== 0) result = result * x;
//     x = x * x;
//     n = (n / 2) | 0;
//   }
//   return result;
// }

// console.log(pow(2, -2));

//recursive
// function pow(x, n, result=1) {
//   if (n === 0) return result;
//   if (n < 0) {
//     x = 1 / x;
//     n = -n;
//   }
//   if (n % 2 !== 0) result = result * x;
//   x = x * x;
//   n = (n / 2) | 0;
//   return pow(x, n, result);
// }

// console.log(pow(2,-2))

//p4 problem:7

// function reverse(n) {
//   const max = 2147483647,
//     min = -2147483648,
//     truncatedMax = (max / 10) | 0,
//     truncatedMin = (min / 10) | 0;
//   let rev = 0;
//   while (n !== 0) {
//     const lastDigit = n % 10;
//     n = (n / 10) | 0;
//     if (rev > truncatedMax || (rev === truncatedMax && lastDigit > max % 10))
//       return 0;
//     if (rev < truncatedMin || (rev === truncatedMin && lastDigit < min % 10))
//       return 0;
//     rev = rev * 10 + lastDigit;
//   }
//   return rev;
// }
// console.log(reverse(-256897455455555));

//pow recursive p2

// function pow(x, n, result = 1) {
//   if (n === 0) return result;
//   if (n < 0) {
//     x = 1 / x;
//     n = -n;
//   }
//   if (n % 2 !== 0) result = result * x;
//   x = x * x;
//   n = (n / 2) | 0;
//   return pow(x, n, result);
// }

// console.log(pow(2,-2))

//insert
// function insert(array, index, elem) {
//   for (let i = array.length - 1; i >= 0; i--) {
//     if (i >= index) {
//       array[i + 1] = array[i];
//       if (i === index) {
//         array[index] = elem;
//       }
//     }
//   }
// }
const b = [22, 33, 44, 55, 66, 77, 88, 99];
// insert(b,7,99999)
// console.log(b)

//recursive

// function insert(array, index, element, i = array.length - 1) {
//   if (i < index) return;
//   if (i >= index) {
//     array[i + 1] = array[i];
//     if (i === index) {
//       array[index] = element;
//     }
//   }
//   insert(array, index, element, i - 1);
// }

// console.log(insert(b, 0, 555555));
// console.log(b);

//delete
// function deleteE(array, index) {
//   for (let i = 0; i < array.length; i++) {
//     if (i >= index) {
//       array[i] = array[i + 1];
//     }
//   }
//   array.length = array.length - 1;
// }

//recursive
// function deleteE(array, index, i = 0) {
//    if (i === array.length) {
//       array.length = array.length - 1;
//       return;
//    }
//   if (i >= index) {
//      array[i] = array[i + 1];
//    }
//    deleteE(array, index, i + 1);
// }

// const c=[22,33,44,55,66,77,88,99,102]
// deleteE(c,7)
// console.log(c)