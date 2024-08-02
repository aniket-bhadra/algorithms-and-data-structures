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

// Big-O -- O(n)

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

console.log(powerOfTwo(3));

// O(1)


