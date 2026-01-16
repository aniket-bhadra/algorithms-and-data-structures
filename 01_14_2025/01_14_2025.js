//pow
// function pow(x, n) {
//   if (n === 0) return 1;
//   if (n < 0) {
//     n = -n;
//     x = 1 / x;
//   }
//   let result = 1;
//   while (n > 0) {
//     if (n % 2 !== 0) result = result * x;
//     x = x * x;
//     n = (n / 2) | 0;
//   }
//   return result;
// }

// console.log(pow(2, -4));

//p2
// function pow(x, n) {
//   if (n === 0) return 1;
//   if (n < 0) {
//     n = -n;
//     x = 1 / x;
//   }
//   let result = 1;
//   while (n > 0) {
//     if (n % 2 !== 0) result = result * x;
//     x = x * x;
//     n = (n / 2) | 0;
//   }
//   return result;
// }

// console.log(pow(2,5))
// console.log(pow(2,-4))

//recursive
// function pow(x, n, result=1) {
//   if (n === 0) return result;
//   if (n < 0) {
//     n = -n;
//     x = 1 / x;
//   }
//   if (n % 2 !== 0) {
//     result = result * x;
//   }
//   x = x * x;
//   n = (n / 2) | 0;
//   return pow(x, n, result);
// }

// console.log(pow(2, -2));

//p2
// function pow(x, n, result = 1) {
//   if (n === 0) return result;
//   if (n < 0) {
//     n = -n;
//     x = 1 / x;
//   }
//   if (n % 2 != 0) {
//     result = result * x;
//   }
//   x = x * x;
//   n = (n / 2) | 0;
//   return pow(x, n, result);
// }

// console.log(pow(2,-4))

//fibonacci
// function fibonacci(n) {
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
// console.log(fibonacci(8))

//recursive

// function fibonacii(n, memory = {}) {
//   if (n === 1 || n === 0) return n;
//   if (memory[n] !== undefined) return memory[n];
//   memory[n] = fibonacii(n - 1,memory) + fibonacii(n - 2,memory);
//   return memory[n];
// }

// console.log(fibonacii(8))


