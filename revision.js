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

// function isPowerOfTwo(n) {
//   if (n < 1) return false;
//   if (n === 1) return true;
//   if (n % 2 !== 0) return false;
//   return isPowerOfTwo(n / 2);
// }
// console.log(isPowerOfTwo(9));

// function factorial(n) {
//   if (n === 1) return 1;
//   return factorial(n-1) * n
// }

// console.log(factorial(5))

// function isPrime(n, i = 2) {
//   if (n % i === 0) return false;
//   if (i * i > n) return true;
//   return isPrime(n, i + 1);
// }
// console.log(isPrime(16))

// function isPrime(n, i = 2) {
//   if (n % i == 0) return false;
//   if (i * i > n) return true;
//   isPrime(n, i + 1);
// }

// function isPrime2(n, i = 2) {
//   if (n % i === 0) return false;
//   if (i * i > n) return true;
//   isPrime2(n, i + 1);
// }

// function fibonnaci(n, memory = {}) {
//   if (n === 1 || n === 0) {
//     return n;
//   }
//   if (memory[n]) return memory[n];
//   memory[n] = fibonnaci(n - 1) + fibonnaci(n - 2);
//   return memory[n];
// }

// console.log(fibonnaci(4));

// function search(array1, target, s, e) {
//   if (s > e) {
//     return -1;
//   }
//   const m = s + ((e - s) >> 1);
//   if (target === array1[m]) {
//     return m;
//   }
//   if(target>array1[m]){
//     return search(array1,target,m+1,e)
//   }
//   if(target<array1[m]){
//     return search(array1,target,s,m-1)
//   }
// }
// const array=[1,2,3,45,66,77,88,101]
// const target=2
// console.log(search(array,target,0,array.length-1))

// const isPrime = (n, i = 2) => {
//   if (n <= 1) return false;
//   if (n === 2) return true;
//   if (n % i == 0) return false;
//   if (i * i > n) return true;

//   return isPrime(n, i + 1);
// };
// console.log(isPrime(6))

// function isPrime(n, i = 2) {
//   if (n <= 3) return n > 1;
//   if (n % i === 0) return false;
//   if (i * i > n) return true;
//   return isPrime(n, i + 1);
// }

// console.log(isPrime(8));

// function search(array1, target) {
//   if (array1.length === 0) return -1;
//   for (let i = 0; i <= array1.length - 1; i++) {
//     if (target === array1[i]) {
//       return i;
//     }
//   }
//   return -1;
// }
//O(n)

// const array = [1, 2, 3, 45, 66, 77, 88, 101];
// const target = 101;
// // console.log(search(array,target))
// function betterLinearSearch(array1, target) {
//   let s = 0;
//   let e = array.length - 1;
//   let key = -1;
//   while (s <= e) {
//     if (target === array1[s]) {
//       key = s;
//       break;
//     }
//     if (target === array[e]) {
//       key = e;
//       break;
//     }
//     s++;
//     e--;
//   }
//   return key;
// }
// console.log(betterLinearSearch(array,target))

//O(1) if the target at last index
//O(n/2) if the target not found

// function recursiveSearch(array1, target, i = 0) {
//   if (i > array1.length - 1) return -1;
//   if (target === array1[i]) {
//     return i;
//   }
//   return recursiveSearch(array1, target, i + 1);
// }

// const array = [1, 2, 3, 45, 66, 77, 88, 101];
// const target = 101;
// console.log(recursiveSearch(array, target));

function fibon(n, memory = {}) {
  if (n === 1 || n === 0) return n;
  if (memory[n]) return memory[n];
  memory[n] = fibon(n - 1) + fibon(n - 2);
  return memory[n];
}
console.log(fibon(6));
