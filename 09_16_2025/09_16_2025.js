//implement queue using stacks

// var MyQueue = function () {
//   this.inStack = [];
//   this.outStack = [];
// };

// MyQueue.prototype.push = function (x) {
//   this.inStack.push(x);
// };

// MyQueue.prototype.pop = function () {
//   if (this.outStack.length === 0) {
//     if (this.inStack.length > 0) {
//       while (this.inStack.length > 0) {
//         this.inStack.push(this.outStack.pop());
//       }
//     }
//   }
//   return this.outStack.pop();
// };

// MyQueue.prototype.peek = function () {
//   if (this.outStack.length === 0) {
//     if (this.inStack.length > 0) {
//       while (this.inStack.length > 0) {
//         this.outStack.push(this.inStack.pop());
//       }
//     }
//   }
//   return this.outStack[this.outStack.length - 1];
// };

// MyQueue.prototype.empty = function () {
//   return this.inStack.length === 0 && this.outStack.length === 0;
// };

//implement a stack using queue
// class Queue {
//   constructor() {
//     this.q = [];
//   }
//   push(value) {
//     this.q.push(value);
//   }
//   pop() {
//     const size = this.q.length;
//     for (let i = 0; i < size - 1; i++) {
//       this.q.push(this.q.shift());
//     }
//     return this.q.shift();
//   }

//   top() {
//     const size = this.q.length;
//     for (let i = 0; i < size - 1; i++) {
//       this.q.push(this.q.shift());
//     }
//     const res = this.q[0];
//     this.q.push(this.q.shift());
//     return res;
//   }

//   isEmpty() {
//     return this.q.length === 0;
//   }
// }

// const stack = new Queue();
// stack.push(11)
// stack.push(12)
// stack.push(13)
// stack.push(14)
// console.log(stack)
// console.log(stack.pop())
// console.log(stack.pop())
// // console.log(stack.pop())
// console.log(stack)
// console.log(stack.isEmpty())
// console.log(stack.top())

//Check for balanced parenthesis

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
// console.log(parenthesis("()[]}"))

//p2-- check fo valid parenthesis

// function checkingParenthesis(s) {
//   const map = {
//     ")": "(",
//     "}": "{",
//     "]": "[",
//   };
//   const stack=[]
//   for (let i = 0; i < s.length; i++) {
//     const key = s[i];
//     if (key in map) {
//       if (stack.length > 0 && map[key] === stack[stack.length - 1]) {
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

// console.log(checkingParenthesis("()[]{}"))
// console.log(checkingParenthesis("()[]}"))

//check for valid parenthesis - p3

// function check(string) {
//   const map = {
//     ")": "(",
//     "}": "{",
//     "]": "[",
//   };
//   const stack = [];
//   for (let i = 0; i < string.length; i++) {
//     let key = string[i];
//     if (key in map) {
//       if (stack.length > 0 && map[key] === stack[stack.length - 1]) {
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
// console.log(check("()[]{"));

//check an array rotated and sorted or not
function check(array) {
  count = 1;
  for (let i = 1; i < array.length * 2; i++) {
    if (array[(i - 1) % array.length] < array[i % array.length]) {
      count++;
      if (count === array.length) return true;
    } else {
      count = 1;
    }
  }
  return false;
}
console.log(check([3,4,5,1,2]))
console.log(check([2,1,3,4]))