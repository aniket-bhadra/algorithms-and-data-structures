// function isPrime(n) {
//   if (n < 2) return false;
//   for (let i = 2; i <= n / 2; i++) {
//     if (n % i === 0) {
//       return false;
//     }
//   }
//   return true;
// }
// console.log(isPrime(2))
// function powerofN(n1,n2) {
//   let result = 1;
//   for (let i = 0; i < n1; i++) {
//     result = result * n2;
//   }
//   return result;
// }
// console.log(powerofN(8,2))

// function checkingPowerofTwo(n) {
//   while (n > 1) {
//     if (n % 2 !== 0) {
//       return false;
//     }
//     n = n / 2;
//   }
//   return true;
// }
// console.log(checkingPowerofTwo(8))

// function fibonacci(n){
//   let array1=[0,1]
//   for(let i=2; i<n; i++){
//     array1[i]= array1[i-1] + array1[i-2]
//   }
//   return array1
// }
// console.log(fibonacci())

// function factorial(n){
//   let initial=1
//   for(let i=n; i>0; i--){
//     initial=initial*i
//   }
//   return initial
// }
// console.log(factorial(3))

// function findingPostionOfFibonacci(n){
//   const initial=[0,1]
//   for(let i=2; i<=n; i++){
//     initial[i] = initial[i-1] + initial[i-2]
//   }
//   return {
//     initial,
//     l:initial[n]
//   }
// }
// console.log(findingPostionOfFibonacci(5))

// function fibon(n){
//   if(n<2) return n;
//   return fibon(n-1) + fibon(n-2)
// }

// console.log(fibon(5))

function isPowerOfTwo(n) {
  if (n < 1) return false;
  if (n === 1) return true;
  if (n % 2 !== 0) return false;
  return isPowerOfTwo(n / 2);
}
console.log(isPowerOfTwo(9));
