//find peak element
// function peakElement(array) {
//   if (array[0] > array[1]) return 0;
//   if (array[array.length - 1] > array[array.length - 2])
//     return array.length - 1;
//   for (let i = 1; i < array.length - 1; i++) {
//     if (array[i] > array[i - 1] && array[i] > array[i + 1]) {
//       return i;
//     }
//   }
//   return false;
// }

// console.log(peakElement([1,2,3,1]))

//logn for 1 peak
// function peakElement(array) {
//   let s = 1,
//     e = array.length - 2;
//   if (array[0] > array[1]) return 0;
//   if (array[array.length - 1] > array[array.length - 2])
//     return array.length - 1;
//   while (s <= e) {
//     const mid = Math.floor((e - s) / 2) + s;
//     if (array[mid] > array[mid + 1] && array[mid] > array[mid - 1]) return mid;
//     else if (array[mid] < array[mid + 1]) {
//       s = mid + 1;
//     } else {
//       e = mid - 1;
//     }
//   }
// }
// console.log(peakElement([5, 4, 3, 2, 1]));
// console.log(peakElement([1,5,1,2,1]));

//buy and sell stocks
// function buyAndSell(array) {
//   let alreadyBought = array[0];
//   let profit = 0;
//   for (let i = 1; i < array.length; i++) {
//     if (array[i] < alreadyBought) {
//       alreadyBought = array[i];
//     } else {
//       currentProfit = array[i] - alreadyBought;
//       profit = Math.max(profit, currentProfit);
//     }
//   }
//   return profit;
// }

// console.log(buyAndSell([7, 1, 5, 3, 6, 4]));
// console.log(buyAndSell([7, 6, 4, 3, 1]));

// p2-- buy and sell stocks

// function stocks(array) {
//   let alreadyBought = array[0];
//   let profit = 0;
//   for (let i = 1; i < array.length; i++) {
//     if (array[i] < alreadyBought) {
//       alreadyBought = array[i];
//     } else {
//       let currentProfit = array[i] - alreadyBought;
//       profit = Math.max(currentProfit, profit);
//     }
//   }
//   return profit;
// }

// console.log(stocks([7, 1, 5, 3, 6, 4]));
// console.log(stocks([7, 6, 4, 3, 1]));

//max sum sub array print
// function print(array) {
//   let curr = array[0],
//     max = array[0],
//     temp = 0,
//     s = 0,
//     e = 0;
//   for (let i = 1; i < array.length; i++) {
//     if (array[i] > array[i] + curr) {
//       temp = i;
//       curr = array[i];
//     } else {
//       curr = array[i] + curr;
//     }
//     if (curr > max) {
//       max = curr;
//       s = temp;
//       e = i;
//     }
//   }
//   return {
//     max,
//     array: array.slice(s, e + 1),
//   };
// }

// console.log(print([-2,1,-3,4,-1,2,1,-5,4]))
// console.log(print([4,1]))
// console.log(print([5,4,-1,7,8]))

// max sum subarray --  p2

// function print(array) {
//   let curr = array[0],
//     max = array[0],
//     temp = 0,
//     s = 0,
//     e = 0;
//   for (let i = 1; i < array.length; i++) {
//     if (array[i] > curr + array[i]) {
//       temp = i;
//       curr = array[i];
//     } else {
//       curr = array[i] + curr;
//     }
//     if (curr > max) {
//       max = curr;
//       s = temp;
//       e = i;
//     }
//   }
//   return {
//     max,
//     subArray: array.slice(s, e + 1),
//   };
// }

// console.log(print([-2, 1, -3, 4, -1, 2, 1, -5, 4]));
// console.log(print([5, 4, -1, 7, 8]));
// console.log(print([1]))

//valid parenthesis
// function parenthesis(s) {
//   const map = {
//     ")": "(",
//     "}": "{",
//     "]": "[",
//   };
//   const stack = [];
//   for (let i = 0; i < s.length; i++) {
//     let key = s[i];
//     if (key in map) {
//       if (stack.length > 0 && stack[stack.length - 1] === map[key]) {
//         stack.pop();
//       } else {
//         return false;
//       }
//     } else {
//       stack.push(key);
//     }
//   }
//   return stack.length === 0;
// }

// console.log(parenthesis("("))
// console.log(parenthesis("("))
// console.log(parenthesis("()[]{}"))
// console.log(parenthesis("([)]"))

//valid parenthesis --p2
function parenthesis(s) {
  const map = {
    ")": "(",
    "}": "{",
    "]": "[",
  };
  const stack = [];
  for (let i = 0; i < s.length; i++) {
    let key = s[i];
    if (key in map) {
      if (stack.length > 0 && stack[stack.length - 1] === map[key]) {
        stack.pop();
      } else {
        return false;
      }
    } else {
      stack.push(key);
    }
  }
  return stack.length === 0;
}

console.log(parenthesis("("))
console.log(parenthesis("("))
console.log(parenthesis("()[]{}"))
console.log(parenthesis("([)]"))
