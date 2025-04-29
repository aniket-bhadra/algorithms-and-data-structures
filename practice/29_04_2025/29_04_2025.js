// function bubbleSort(array1) {
//   n = array1.length;
//   for (let i = 0; i < n - 1; i++) {
//     for (let j = 0; j < n - 1 - i; j++) {
//       if (array1[j] > array1[j + 1]) {
//         let temp = array1[j];
//         array1[j] = array1[j + 1];
//         array1[j + 1] = temp;
//       }
//     }
//   }
// }
// const arr=[30,29,28,27,26]
// bubbleSort(arr)
// console.log(arr)

// function test(n){
//    console.log(n)
//    if(n>0){
//       test(n-1)
//    }
//    console.log(n)
// }
// test(5)

//stack using array
// const stack = [];
// let currentLength = stack.length;
// let stackMaxSize = 3;

// function push(newElement) {
//   if (currentLength >= stackMaxSize) {
//     console.log("stack is full");
//   } else {
//     stack[currentLength] = newElement;
//     currentLength++;
//   }
// }
// function pop() {
//   if (currentLength === 0) {
//     console.log("stack is empty");
//     return undefined;
//   } else {
//     let poppedElement = stack[currentLength - 1];
//     stack.length = stack.length - 1;
//     currentLength--;
//     return poppedElement;
//   }
// }

// console.log(stack);
// pop();

// push(22);
// console.log(stack);
// console.log(pop());
// push(32);
// push(48);
// push(66);
// push(66);
// push(66);
// push(66);
// push(66);
// console.log(stack);
// console.log(stack);
// console.log(pop());
//practice--
//again implement stack using array
// const stack = [];
// let stackLength = stack.length;
// const stackMax = 5;

// function push(n) {
//   if (stackLength >= stackMax) {
//     console.log("stack overflow");
//   } else {
//     stack[stackLength] = n;
//     stackLength++;
//   }
// }
// function pop() {
//   if (stackLength > 0) {
//     const poppedElement = stack[stackLength - 1];
//     stack.length = stackLength - 1;
//     stackLength--;
//     return poppedElement;
//   } else {
//     console.log("stack is already empty");
//     return undefined;
//   }
// }
// function top() {
//   if (stackLength > 0) {
//     return stack[stackLength - 1];
//   } else {
//     console.log("stack is empty");
//   }
// }
// console.log(stack);
// console.log(pop());
// push(5);
// push(25)
// push(26)
// push(27)
// push(99)
// console.log(stack);
// console.log(top())
// console.log(stack[0])

//reverse string using stack
// function reverseStringUsingStack(str) {
//   const stack = [];
//   let stackLength = stack.length;
//   const maxSize = str.length;

//   function push(element) {
//     if (stackLength >= maxSize) {
//       console.log("stack overflow");
//     } else {
//       stack[stackLength] = element;
//       stackLength++;
//     }
//   }
//   function pop() {
//     if (stackLength > 0) {
//       const poppedElement = stack[stackLength - 1];
//       stack.length = stackLength - 1;
//       stackLength--;
//       return poppedElement;
//     } else {
//       console.log("stack is already empty!!");
//       return undefined;
//     }
//   }

//   const strArray = str.split("");
//   for (let i = 0; i <= strArray.length - 1; i++) {
//     push(strArray[i]);
//   }
//   for (let i = 0; i <= strArray.length - 1; i++) {
//     strArray[i] = pop();
//   }
//   return strArray.join("");
// }
// console.log(reverseStringUsingStack("hello"));

//reverse a string with built in
// function reverseStr(str) {
//   return str.split("").reverse().join("");
// }

// function reverseString(str) {
//   const strArray = str.split("");
//   const newA = [];
//   for (let i = 0; i <= strArray.length - 1; i++) {
//     newA.push(strArray[i]);
//   }
//   for (let i = 0; i <= strArray.length - 1; i++) {
//     strArray[i] = newA.pop();
//   }
//   return strArray.join("");
// }
// console.log(reverseString("hello"));

class Stack {
  stack = [];
  stackLength = stack.length;
  maxSize;
  constructor(maxSize) {
    this.maxSize = maxSize;
  }
  push(newElement) {
    if (this.stackLength >= this.maxSize) {
      console.log("stack overflow");
    } else {
      this.stack[this.stackLength] = newElement;
      this.stackLength++;
    }
  }
  pop() {
    if (this.stackLength > 0) {
      const poppedElement = this.stack[this.stackLength - 1];
      this.stack.length = this.stackLength - 1;
      this.stackLength--;
      return poppedElement;
    } else {
      console.log("stack is already empty!!");
      return undefined;
    }
  }
  top() {
    return this.stack[this.stackLength - 1];
  }
  display() {
    for (let i = 0; i <= this.stackLength - 1; i++) {
      console.log(this.stack[i]);
    }
  }
}
const s1 = new Stack(5);
console.log(s1);
s1.push(25);
s1.push(26);
s1.push(28);

console.log(s1);
console.log(s1.pop())

console.log(s1.top());
s1.display();
