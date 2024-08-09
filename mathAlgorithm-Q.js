//Q. fibonacci sequence

function fibonacci(n) {
  const initial = [0, 1];
  for (let i = 2; i < n; i++) {
    initial[i] = initial[i - 1] + initial[i - 2];
  }
  return initial;
}

// console.log(fibonacci(3));

// Big-O -- O(n)

//Q. factorial of n

function factorial(n) {
  let num = 1;
  for (let i = n; i > 0; i--) {
    num = num * i;
  }
  return num;
}
let result = factorial(0);

// console.log(result);

// Big-O -- O(n)

//determine if the number is prime or not

function isPrime(n) {
  if (n < 2) return false;
  for (let i = 2; i <= Math.sqrt(n); i++) {
    if (n % i === 0) {
      return false;
    }
  }
  return true;
}

// console.log(isPrime(2));

// Big-O -- O(sqrt of n)

//power of 2

// function powerOfTwo(n) {
//   if (n === 1) return true;
//   for (let i = 2; i <= n; i *= 2) {
//     if (i === n) {
//       return true;
//     }
//   }
//   return false;
// }

// function powerOfTwo(n) {
//   if (n < 1) return false;

//   while (n > 1) {
//     if (n % 2 !== 0) {
//       return false;
//     }
//     n /= 2;
//     // console.log(n)
//   }
//   return true;
// }
//  O(logn)

const powerOfTwo = (n) => {
  if (n < 1) return false;

  return (n & (n - 1)) === 0;
};

// console.log(powerOfTwo(3));

// O(1)

//find the nth number in fibonnic sequence

// const nthInFibonnaci = (n) => {
//   const myArray = [0, 1];
//   for (let i = 2; i <= n; i++) {
//     myArray[i] = myArray[i - 1] + myArray[i - 2];
//   }
//   return myArray[n];
// };

// console.log(nthInFibonnaci(1));

//recursion

// function ten(n) {
//   if (n >= 10) return n;
//   // console.log(n)
//   return ten(n + 1);
// }

// // console.log(ten(0));
// const input = "hello";
// console.log(input.substring(1)+ input.charAt(0));

//nth fibonnaci with recursion

function fib(n) {
  if (n < 2) return n;
  return fib(n - 1) + fib(n - 2);
}

// const result2 = fib(50);
// console.log(`without memoization: ${result2}`);

function fibon(n, memory = {}) {
  if (n < 2) return n;
  if (memory[n]) return memory[n];

  memory[n] = fibon(n - 1, memory) + fibon(n - 2, memory);
  return memory[n];
}

// console.log(fibon(50));

//binary search using recurison
function search(array1, target, s, e) {
  if (s > e) return -1;
  let m = Math.floor((s + e) / 2);
  if (array1[m] === target) return m;
  else if (target > array1[m]) {
    return search(array1, target, s + 1, e);
  } else {
    return search(array1, target, s, e - 1);
  }
}

let array2 = [2, 3, 5, 6, 8, 9, 25, 27, 65, 88, 99];
console.log(search(array2, 88, 0, array2.length - 1));

function searchLoop(array1, target, s, e) {
  let m = 0;
  while (e >= s) {
    m = Math.floor((s + e) / 2);
    if (array1[m] === target) return m;
    else if (target > array1[m]) {
      s = m + 1;
    } else {
      e = m - 1;
    }
  }
  return -1;
}

console.log(searchLoop(array2, 88, 0, array2.length - 1));

function recursiveLinearSearch(arr, target, index = 0) {
  if (index >= arr.length) {
    return -1;
  }
  if (arr[index] === target) {
    return index;
  }

  return recursiveLinearSearch(arr, target, index + 1);
}

// Example usage
const arr = [2, 4, 6, 8, 10];
const target = 8;
const result22 = recursiveLinearSearch(arr, target);
