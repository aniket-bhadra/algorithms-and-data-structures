//check an array sorted and rotated or not
// function check(array) {
//   let count = 1;
//   for (let i = 1; i < array.length * 2; i++) {
//     if (array[(i - 1) % array.length] <= array[i % array.length]) {
//       count++;
//       if (count === array.length) return true;
//     } else {
//       count = 1;
//     }
//   }
//   return false;
// }
// console.log(check([2,1,3,4]))
// console.log(check([3,4,5,1,2]))

//max sub array
// function subArray(array) {
//   let curr = array[0];
//   let max = array[0];
//   for (let i = 1; i < array.length; i++) {
//     curr = Math.max(array[i], curr + array[i]);
//     max = Math.max(curr, max);
//   }
//   return max;
// }
// console.log(subArray([2, -1, 3, -4, 5, -2]));
// console.log(subArray( [5,4,-1,7,8]));

//print the max sub array

// function print(array) {
//   let curr = array[0];
//   let max = array[0];
//   let s = 0,
//     e = 0,
//     temp = 0;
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
// console.log(print([5, 4, -1, 7, 8]));
// console.log(print([-2,1,-3,4,-1,2,1,-5,4]
// ));

//print p2
// function print(array) {
//   let curr = array[0],
//     max = array[0],
//     s = 0,
//     e = 0,
//     temp = 0;
//   for (let i = 1; i < array.length; i++) {
//     if (array[i] > array[i] + curr) {
//       curr = array[i];
//       temp = i;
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
//     sub: array.slice(s, e + 1),
//   };
// }
// console.log(print([-2, 1, -3, 4, -1, 2, 1, -5, 4]));
// console.log(print([5,4,-1,7,8]));
// console.log(print([-2,1,2,3]));

//p3
// function print(array) {
//   let curr = array[0],
//     max = array[0],
//     temp = 0,
//     s = 0,
//     e = 0;
//   for (let i = 1; i < array.length; i++) {
//     if (array[i] > array[i] + curr) {
//       curr = array[i];
//       temp = i;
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

// console.log(print([-2,1,-3,4,-1,2,1,-5,4]))
// console.log(print([5,4,-1,7,8]))

//p4
// function print(array) {
//   let curr = array[0],
//     max = array[0],
//     temp = 0,
//     s = 0,
//     e = 0;
//   for (let i = 1; i < array.length; i++) {
//     if (array[i] > array[i] + curr) {
//       curr = array[i];
//       temp = i;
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
// console.log(print([5,4,-1,7,8]))
// console.log(print([1,-3,2,1,-1,3]))

//valid parenthesis

function validParenthesis(s) {
  const map = {
    ")": "(",
    "}": "{",
    "]": "[",
  };
  const stack = [];
  for (let i = 0; i < s.length; i++) {
    let key = s[i];
    if (key in map) {
      if (stack.length > 0 && map[key] === stack[stack.length - 1]) {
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

console.log(validParenthesis("()[]{}"))
console.log(validParenthesis("([])"))
console.log(validParenthesis("()[]}"))