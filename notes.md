## Measure Performance of an algo

### Ways

### 1️⃣ **Absolute Execution Time** (⏳ Measuring Real Time Taken)  
📌 **What it means**: Run an algorithm and record how long it takes.  

💡 **Example**:  
- You run **Bubble Sort** on **two different computers**:  
  - **Old laptop** → Takes **10 seconds**  
  - **Gaming PC** → Takes **2 seconds**  
- The execution time **depends on the computer's speed**, so results are **not reliable** for comparing algorithms.  

❌ **Why it’s not good?**  
- Different CPUs, RAM, and operating systems can give **different results**.  
- Running the **same algorithm** on different machines gives **different times**, making comparison unfair.  

---

### 2️⃣ **Number of Instructions Executed** (🔢 Counting Steps)  
📌 **What it means**: Count how many steps (instructions) the algorithm runs.  

💡 **Example**:  
Imagine you have two sorting algorithms:  
1. **Algorithm A** runs **100 simple steps**.  
2. **Algorithm B** runs **50 complex steps** (but each takes longer).  
Even though **A has more steps**, it could still be **faster** if the steps are simple.  

❌ **Why it’s not good?**  
- Different instructions take **different amounts of time**.  
- Counting steps doesn’t always reflect real performance.  

---

### 3️⃣ **Memory Usage in Bytes** (💾 Measuring RAM Used)  
📌 **What it means**: Measure how much memory an algorithm uses.  

Some fast algorithms use more memory (like Merge Sort).

Some slow algorithms use less memory (like Bubble Sort).

Measuring memory alone won’t tell us if an algorithm is actually fast! 

- **32-bit systems** use **4 bytes** for memory addresses, while **64-bit systems** use **8 bytes**.  
- The **same algorithm** may use **more memory** on a **64-bit machine** than on a **32-bit machine**.  
- Some data types (e.g., `long`, pointers) take **more space** in **64-bit systems**, increasing memory usage.  
- **Example**: A program using **10 million pointers** → **40MB (32-bit) vs. 80MB (64-bit)**.  
- **Conclusion**: Measuring memory usage **alone** isn’t reliable because it changes based on system architecture! 🚀

let arr1 = [1, 2, 3];
let arr2 = [arr1, arr1];  // Array of references to arr1


Primitive arrays (like arr1 = [1, 2, 3]) use the same amount of memory in both 32-bit and 64-bit systems.

Arrays of references (like arr2 = [arr1, arr1]) use more memory in 64-bit systems because references (memory addresses) are 8 bytes in 64-bit and 4 bytes in 32-bit.

The values inside the arrays stay the same across 32-bit and 64-bit systems, but the references (memory addresses) take up more space on 64-bit systems because pointers are larger.

this way memory usage in bytes also depends on hardware


---

### 4️⃣ **Using Input Size (Time & Space Complexity)** (📈 Best Method!)  
📌 **What it means**: Measure how an algorithm’s performance changes when the **input size increases**.  

💡 **Example**: Sorting numbers  
| Input Size | **Bubble Sort (O(n²))** | **Merge Sort (O(n log n))** |  
|------------|----------------|----------------|  
| **1,000 numbers** | 1 sec | 0.01 sec |  
| **1,000,000 numbers** | 10,000 sec ❌ | 0.1 sec ✅ |  

---

### 🔥 **Final Conclusion**  
✔ **Absolute Execution Time, Number of Instructions, and Memory Usage** **are unreliable** because they depend on the machine.  
✔ **Time & Space Complexity (Big-O Notation) is the best method** because it shows how an algorithm behaves as input size grows, regardless of hardware! 🚀

* Time Complexity: How the amount of time an algorithm takes changes as the size of the input grows.
* Space Complexity: How the amount of memory an algorithm uses changes as the size of the input grows.

so basically We measure the performance of an algorithm based on the input size. By looking at how the algorithm performs with different amounts of data.

### represent complexity

Big O notation (O): worst case complexity
Omega notation (Ω) : best case complexity
Theta notation (Θ) : average case complexity


Upper Bound (Big O): The maximum time or space an algorithm will need. It's the worst-case scenario. 

Lower Bound (Omega): The minimum time or space an algorithm will need. It's the best-case scenario.

Tight Bound (Theta): The exact time or space an algorithm will need on average. 

ex--

```javascript
function earlyExitSearch(array, target) {
    if (array.length === 0) return -1;
    if (array[0] === target) return 0;
    for (let i = 1; i < array.length; i++) {
        if (array[i] === target) {
            return i;
        }
    }
    return -1;
}
```
Returning `-1` as an index when an element is not found is a convention because:  

- **`-1` is not a valid index** in arrays/lists.  
- It clearly indicates "not found" without ambiguity.  
- It's easy to check (`if index == -1`).  

This keeps code simple and consistent.

### Bounds for This Algorithm

1. **Worst-case (Big O)**:
   - **O(n)**: The target element is at the last position or not in the array at all. The loop runs through the entire array.

2. **Average-case (Theta)**:
   - **Θ(n/2)**: On average, the target element is somewhere in the middle of the array. The loop runs through about half the array.

3. **Best-case (Omega)**:
   - **Ω(1)**: The target element is the very first element. The loop finds it immediately in the initial check.

In this example, we have:
- **Worst-case (O(n))**: Linear time.
- **Average-case (Θ(n/2))**: Half-linear time.
- **Best-case (Ω(1))**: Constant time.



so basically Ω(1) & O(1) are different

- **Ω(1)**: Indicates that the algorithm's lower bound (best-case) is constant time. This means that in the best-case scenario, the algorithm will take a constant amount of time to complete, regardless of the input size.
  
- **O(1)**: Indicates that the algorithm's upper bound (worst-case) is constant time. This means that in the worst-case scenario, the algorithm will still take a constant amount of time to complete, regardless of the input size.

So, while both **Ω(1)** and **O(1)** describe constant time, they apply to different scenarios:

- **Ω(1)**: Best-case scenario.
- **O(1)**: Worst-case scenario.

### Example 

```javascript
function checkFirstElement(array, target) {
    return array[0] === target;
}
```
O(1) means constant time in the worst case. Statements don’t have to run exactly once—they can run multiple times, but the number of executions must be fixed and independent of input size. So, it’s not true that statements run only once, but it is true that any repetition is constant every time.

For this function:
- **Best-case (Ω(1))**: If the array is empty or the first element matches the target, the function completes in constant time.
- **Worst-case (O(1))**: Even in the worst case (when the first element does not match), the function still completes in constant time.

In this case, both the best-case and worst-case complexities are constant, so:
- **Ω(1)** and **O(1)** both apply, indicating constant time.

However, for more complex algorithms, the best-case and worst-case complexities can be different, necessitating the use of different notations to describe their performance accurately in various scenarios.


### few tricky things

- **O(n/2) is equal to O(n)**: This is because we ignore constant factors in Big O notation. Dividing by 2 is just a constant, so it doesn't change the overall rate of growth.

- **O(√n) is not equal to O(n)**: This is because **√n** grows much slower than **n**. When comparing growth rates, if one grows significantly slower, we cannot consider them equivalent.

So, if something grows much slower than **n** (like **√n**), we do not treat it as **O(n)**. However, if the difference is just a constant factor (like **n/2**), we do treat it as **O(n)**.

  -- another ex-
```javascript
function isPrime(n) {
  if (n < 2) return false;
  for (let i = 2; i <= n / 2; i++) {
    if (n % i === 0) {
      return false;
    }
  }
  return true;
}
```

### Best-case Complexity (Ω)
- **Ω(1)**: This occurs if `n` is less than 2 or if `n` is divisible by 2 (for example, `n = 4`). The function returns immediately after a few checks.

### Average-case Complexity (Θ)
- **Θ(n/4)**: On average, if `n` is not a prime number, the loop will find a divisor around halfway through its range. However, since constants are ignored in Big O notation, this simplifies to **Θ(n)**.

### Worst-case Complexity (O)
- **O(n/2)**: This occurs if `n` is a prime number. The loop will run through all numbers from 2 to `n/2` without finding a divisor.

However, since we generally omit constants in Big O notation, **O(n/2)** simplifies to **O(n)**.

### Corrected Analysis
- **Best-case (Ω)**: Ω(1)
- **Average-case (Θ)**: Θ(n)
- **Worst-case (O)**: O(n)


### time complexity

-- we can not calculate absoulte running time of an algoritm, so what we do-- count the number of times a statement executes based on the input size.

O(1) for an algorithm that takes the same amount of time regardless of input size (constant time).
O(n) for an algorithm where the time taken grows linearly with the input size (single loop).
O(n²) for an algorithm with 2 nested loops.
O(n³) for an algorithm with 3 nested loops.
O(log n) for an algorithm where the input size is reduced by half in each iteration.

### space complexity

O(1): Uses a constant amount of extra space, regardless of input size.
O(n): Uses space proportional to the input size (e.g., storing an additional array).
O(log n): Uses space that grows logarithmically with the input size (e.g., recursion depth in binary search).

O(n²): Uses space proportional to the square of the input size (e.g., a 2D array).
O(n³): Uses space proportional to the cube of the input size (e.g., a 3D array).

- Multiple algorithm exist for the same problem & there is no right solution, different algorithms works well under different constrants.

## Big-O
so
Suppose there is an algorithm, and we give it a number to perform a certain operation. In the worst case, the highest time the algorithm can take or the highest space it can consume is what we define as **Big-O**.  

For example, in **linear search**, if the element we are searching for is the first element in the array, we find it immediately, taking constant time (**Ω(1)**). However, in **Big-O analysis**, we consider the worst-case scenario—what if the element is not in the array at all or is at the last index? In that case, the algorithm will take the longest time to execute, which is **O(n)** (where **n** is the array size). Similarly, we analyze the maximum space an algorithm may consume.  

### **Real-Life Analogy**  
Think of Big-O like checking **how bad traffic can get** on a highway. On a good day, you might reach your destination quickly (**best case**), but what we really care about is the **worst-case**—how long would it take if there’s an accident or a huge traffic jam? Big-O tell us **the maximum time we might have to wait** in the worst conditions.  

Since Big-O tells us the worst-case time/space complexity, it also helps analyze **how many times a statement or block of code may execute in the worst case**. For example, in **linear search**, if the element is missing or at the last position, the comparison (`if` condition) will run **n times**.  

That’s why we **focus on Big-O instead of Theta (Θ) or Omega (Ω)**—because we want to **prepare for the worst possible scenario**. Our goal is to optimize our code so that even if the worst happens, our algorithm performs efficiently.

**Big-O is an upper bound**—it defines the worst-case time and space an algorithm takes.  

Similarly, if there’s an accident or a huge traffic jam, **Big-O tell us the maximum time we might have to wait in that condition**. This is the upper bound, meaning **we won’t need to wait longer than that time**.  

Likewise, an algorithm **won’t take more than the Big-O time or space** in the worst case.

**Space complexity** is about how many **memory units** the algorithm uses, and **how that usage grows** as input `n` grows — linear? logarithmic? constant? ➡️  it's **not** about the size of individual values, but **how much total memory** is needed.

**Time complexity** is about how the **number of operations** (not just "time taken") grows as input grows.

Now, once you know the growth relation (say, linear):
Ω (Omega) → the lower bound — algorithm will take at least this much in that linear relation.
O (Big-O) → the upper bound — algorithm will take at most this much in that linear relation
Θ (Theta) → the tight bound — algorithm takes exactly this much in that linear relation

Complexity gives you the growth category (linear, quadratic, etc.), but Big-O, Omega, and Theta tell you the actual performance range within that category — and this range is completely different for each algorithm's behavior!
Same linear relationship doesn't mean same bounds: linear search can be Ω(1) to O(n), while printing all elements is always Ω(n) to O(n), — the category is shared, but the performance story is unique!

Big O complexity is NOT about exact count - it's about how things grow when input gets bigger.**

O(n²) doesn't mean exactly n² operations for n=5. It means when n increases (5→6→7→1000), the operations/memory grows like n² pattern.**

O(1) doesn't mean 1 variable - algorithm can use 100 variables, but when n increases, that count stays the same.**

It's NEVER the exact count - it's the growth pattern.**

It's always about the rate of growth, not exact count.**

### Objects- Big-O

insert/remove an property - time complexity - O(1)
(no matter how many properites exist in a object,it takes same amount of time to insert/remove a property)

access an property - time complexity - O(1)

search - time complexity - O(n)
if you want to search for an value in an object time complexity linear

Object.keys() - time complexity - O(n)
Object.values() - time complexity - O(n)
Object.entries() - time complexity - O(n)

### Arrays- Big-O

insert/remove at the end - time complexity- O(1)

insert/remove at the beginning - time complexity- O(n) (since index has to be reset for every remaining element in the array)

access - time complexity- O(1)

searching - time complexity- O(n)

push/pop - time complexity- O(1)

shift/unshift/concat/slice/splice - time complexity- O(n)


forEach/map/filter/reduce - time complexity- O(n)
(if you use these methods and the callback fun also contain loop then the time complexity will be quadratic)

### O(logn) vs O(n/2)
function powerOfTwo(n) {
  if (n < 1) return false;

  while (n > 1) {
    if (n % 2 !== 0) {
      return false;
    }
    n /= 2;
    // console.log(n)
  }
  return true;
}

- O(logn)

function isPrime(n) {
  if (n < 2) return false;
  for (let i = 2; i <= n / 2; i++) {
    if (n % i === 0) {
      return false;
    }
  }
  return true;
}

- O(n/2)

### Dividing by 2 Each Time

- **What happens:** Each time, we divide \( n \) by 2.
- **Example:** Start with 16. 
  - 16 / 2 = 8
  - 8 / 2 = 4
  - 4 / 2 = 2
  - 2 / 2 = 1
- **Steps:** This took 4 steps (which is \( \log_2(16) \)).
- **Conclusion:** It takes \( O(\log n) \) steps to reduce \( n \) to 1.

### Multiplying by 2 Each Time

- **What happens:** Each time, we multiply \( i \) by 2.
- **Example:** Start with 2, aim to reach 16.
  - 2 * 2 = 4
  - 4 * 2 = 8
  - 8 * 2 = 16
  
  

- **Steps:** This took 4 steps (which is \( \log_2(16) \)).

- **Conclusion:** It takes \( O(\log n) \) steps to reach \( n \) by multiplying by 2.



### Conclusion:

- **The loop runs \( O(\log n) \) because it takes logarithmic steps (multiplying by 2) to reach or exceed \( n \).**



So basically, if I give 512 as input for `powerOfTwo`, the statements inside the loop will execute at most 9 times. But if I provide a number close to 512 that is prime, like 509, to `isPrime`, the statements inside the loop will run at most 253 times. This is the difference: this is why `isPrime` is linear \( O(n) \), and `powerOfTwo` is \( O(\log n) \). In `powerOfTwo`, in every iteration, \( n \) gets divided by 2, so the number of times the statements execute is much fewer than \( n \). That is why it is \( O(\log n) \). But in the case of `isPrime`, the loop will run \( n/2 \) times. In every iteration, the loop keeps executing until it reaches \( n/2 \). It does not reduce \( n \) by 2 in every iteration like `powerOfTwo`. That is why `isPrime` is \( O(n) \): as \( n \) increases, the statements' execution also increases linearly. But in the case of `powerOfTwo`, when \( n \) increases, the statements' execution increases at a much slower rate, precisely \( \log_2(n) \) because \( n \) is divided by 2 in every iteration. So if there is a loop, it is mostly \( O(n) \) complexity, but if there is a loop and in every iteration \( n \) is reduced by half, then it is \( O(\log n) \). 


- **If a loop reduces  n  by dividing by 2 each time, it’s \( O(\log n) \).**  
- **Dividing by 2:** \( O(\log n) \) because the steps needed to reach 1 are logarithmic.

- **If a loop increases by multiplying by 2 each time, it’s also \( O(\log n) \).
- **Multiplying by 2:** \( O(\log n) \) because the steps needed to reach \( n \) are logarithmic. 

so, 
If the loop multiplies \( i \) by 2 each iteration (\( i *= 2 \)), this means \( i \) increases exponentially (2, 4, 8, 16, ...). That is why the time complexity is \( O(\log n) \). Similarly, if \( n \) is divided by 2 in each iteration, then it also reduces exponentially (16, 8, 4, 2). That is why in that case, the time complexity is also \( O(\log n) \).
In both scenarios (multiplying by 2 or dividing by 2), the change is exponential, leading to a logarithmic time complexity \( O(\log n) \).

so, Both cases are \( O(\log n) \) because the number of steps grows logarithmically with \( n \). because
In both cases, whether through multiplying or dividing, we are reducing the range that the loop would otherwise run through. This reduction in range happens at a logarithmic rate. That is why in both cases, the time complexity is \( O(\log n) \).

### what if i would change the loop to \( i++ \)
  - The loop increments \( i \) by 1 each iteration (`i++`).
  - This means \( i \) increases linearly (2, 3, 4, 5, ...).
  - The loop runs from 2 up to \( n \) linearly.
  because the range of the loop does not get reduced exponentially; instead, it increases linearly.making the time complexity \( O(n) \).



- **Logarithmic time (O(log n))**:  
  If `n = 16`, the loop runs **4 times** → `log₂(16) = 4`.  
  If `n = 256`, the loop runs **8 times** → `log₂(256) = 8`.  
  The number of iterations grows **slowly** as `n` increases.

- **Linear time (O(n))**:  
  If `n = 16`, the loop runs **16 times**.  
  If `n = 256`, the loop runs **256 times**.  
  The number of iterations grows **directly with n**.

---


---


## O(logn) vs O(n) vs O(n/2) vs O(sqrt of n)


### Functions:

1. **\(O(\log n)\)**
   ```javascript
   function logN(n) {
     let count = 0;
     for (let i = 2; i <= n; i *= 2) {
       count++;
     }
     return count;
   }
   ```

2. **\(O(\sqrt{n})\)**
   ```javascript
   function sqrtN(n) {
     let count = 0;
     for (let i = 2; i <= Math.sqrt(n); i++) {
       count++;
     }
     return count;
   }
   ```

3. **\(O(n/2)\)**
   ```javascript
   function nDiv2(n) {
     let count = 0;
     for (let i = 0; i < n / 2; i++) {
       count++;
     }
     return count;
   }
   ```

4. **\(O(n)\)**
   ```javascript
   function linearN(n) {
     let count = 0;
     for (let i = 0; i < n; i++) {
       count++;
     }
     return count;
   }
   ```

### Code to Run All Functions:

```javascript
let n = 512;

let logNCount = logN(n);
let sqrtNCount = sqrtN(n);
let nDiv2Count = nDiv2(n);
let linearNCount = linearN(n);

```
powerOfTwo Execution:


isPrime Execution:


Total iterations: 22 (square root steps).
### Expected Output:
- **\(O(\log n)\):**
  - Number of iterations: \(\log base 2(512) = 9\)
  - `O(log n) count: 9`
  here Starts with i = 2 and multiplies by 2 each time.
  Values of i: 2, 4, 8, 16, 32, 64, 128, 256, 512.
  Total iterations: 9 (logarithmic steps).
  
- **\(O(\sqrt{n})\):**
  - Number of iterations: \(\sqrt{512} \approx 22.6\)
  - `O(sqrt n) count: 22`
  here Starts with i = 2 and increments by 1 each time until sqrt(512).
  sqrt of 512 ≈ 22.6 so the loop runs up to 22.

- **\(O(n/2)\):**
  - Number of iterations: \(512 / 2 = 256\)
  - `O(n/2) count: 256`

- **\(O(n)\):**
  - Number of iterations: \(512\)
  - `O(n) count: 512`

---

### Big-O Time Complexities from JavaScript Examples

#### **`O(log n)`**
- The number of steps grows slowly as `n` increases.
- Typically occurs when:
  - The loop variable grows exponentially (e.g., `i *= 2`), **or**
  - The input size is reduced by half each iteration (e.g., binary search).
- In both cases, operations grow at a **logarithmic rate** compared to `n`.

#### **`O(√n)`**
- Grows faster than `O(log n)` but much slower than `O(n)`, so it’s **not equal to linear time**.
- **it can't be considered equal to `n` in Big-O**, because it grows **much slower** than `n`.

#### **`O(n/2)`**
- Loop runs half as many times as `O(n)`, but constants are ignored in Big-O.
- So, it's still classified as **`O(n)`**.

#### **`O(n)`**
- Grows directly with the input size.

---

This comparison shows how different time complexities scale with input size \(n\). \(O(\log n)\) grows the slowest, followed by \(O(\sqrt{n})\), then \(O(n/2)\), and \(O(n)\) grows the fastest. 

---

## 🔹 Space Complexity vs Auxiliary Space

### ✅ Core Difference:

- **Auxiliary Space**:  
  Extra space used by the algorithm **excluding** input.

- **Space Complexity**:  
  **Total space used** = Input size + Auxiliary Space

---

### ✅ Example:

Reversing an array:

- Input: Array of size `n` → **O(n)** input space  
- Algorithm: Swaps in-place → **O(1)** auxiliary space  
- ✅ **Auxiliary Space** = O(1)  
- ✅ **Space Complexity** = O(n) + O(1) = **O(n)**

> So yes — **space complexity includes input size**, auxiliary space does not.

---

### 🛠 Corrected Examples:

#### 🔹 Example 1:

An algorithm takes an array and stores the **first element** in a variable.

- Input array: O(n)  
- One extra variable: O(1) auxiliary space  
- ✅ **Auxiliary Space** = O(1)  
- ✅ **Space Complexity** = O(n)


---

#### 🔹 Example 2:

An algorithm creates a **new array** of same size as input.

- Input array: O(n)  
- New array: O(n) auxiliary space  
- ✅ **Auxiliary Space** = O(n)  
- ✅ **Space Complexity** = O(n) + O(n) = O(n)

✅ **Final Summary:**

> 🔹 **Auxiliary Space** = Extra memory excluding input  
> 🔹 **Space Complexity** = Total memory = Input + Auxiliary  
> 🔹 If memory usage grows with input size (n, n², etc.), that defines the complexity.

---

For the first scenario:
- If an algorithm creates 4 arrays each of size n, the auxiliary space is indeed O(n) + O(n) + O(n) + O(n) = O(4n)
- Input space is O(n)
- Total space complexity is O(4n) + O(n) = O(5n), which simplifies to O(n)

For the second scenario:
- If the algorithm creates an array for each element of the input array, and each of those arrays has size n, then auxiliary space is O(n²)
- Input space is O(n)
- Total space complexity is O(n²) + O(n) = O(n²)

 space complexity is the sum of auxiliary space (additional space used by the algorithm) and input space. When determining the final complexity, we identify the dominant term and ignore constants, focusing on how space requirements grow with input size.
---

----------------------------------------------------------------------------------------------------

### callstack & function calls

1.  When a function is called, it is added to the call stack.
2. The function runs its code.
3.  If the function calls another function, the new function is added to the call stack.
4. When a function finishes (reaches its closing `}`), it is removed from the call stack.
5.  and then Execution goes back to the next line after the function call in the calling function. Whether it is a return statement or other statements, it starts executing those.
6.  If there is no more code to execute in the calling function, execution control goes to the closing bracket `}` of the calling function, and it is removed from the call stack.
7. While the function has not finished executing, it remains in the stack. Every function that stays in the stack means its execution is still in progress

### recursion
a function that calls itself to solve smaller instances of the same problem.

### base condition
it is a condition where our recursion will stop making new calls

### point to remember
Recursion is when a function calls itself. So here, a function is calling itself, and the function body is the same, but still, each function call gets a separate memory in the stack. Whatever variable each function creates, that variable can only be accessed from that function only. The body is the same, but still, variables created by each call cannot be accessed by all functions. Each function gets separate memory, and each variable created inside that function can only be accessed by that function. But yes, if any function returns a value, then the calling function can access that. Other than that, even if it’s the same function body, no function call can access the variables created by other calls when they are in the stack.


```js
function print(n){ 
    // base condition
    if(n === 5){
        console.log(n);
        return;
    }

    // body
    console.log(n);

    // recursive call
    print(n + 1);
}

print(0);
```

✅ **Base condition**: `if(n === 5)` → stops further recursive calls.  
✅ **Body**: `console.log(n)` → main logic.  
✅ **Recursive call**: `print(n + 1)` → calls the function again.


## Why Recursion?

- It helps break a big problem into smaller ones, making it easier to solve complex questions.  
- Recursive solutions can often be converted to iterative ones, and vice versa.  
- Recursion uses more memory because each function call is stored in the call stack (so space complexity is not constant).  
- **Iteration** is better for performance (uses less memory, no risk of stack overflow).  
- But writing an iterative solution can be harder, so we often start with recursion and later optimize it by converting to iteration.


When you write recursion in the form of a formula, it's called a recurrence relation.

Example:
fib(n) = fib(n - 1) + fib(n - 2)

base condition:
It’s a value you already know the answer for.
It tells the recursion when to stop.

How to think?
👉 “What is the smallest/easiest input where I know the answer directly?”
✏️ If I know it, I stop (base case).
✏️ If I don’t, I break it down (recursive step).



For example, in finding the n-th Fibonacci number, the base conditions are:
fib(0) = 0 and fib(1) = 1

function fib(n) {
  if (n < 2) return n;
  return fib(n - 1) + fib(n - 2);
}

const result2 = fib(4);
// console.log(result2);

Direct recursion: A function calls itself directly.

Indirect recursion: A function calls another function, which eventually calls the original function.

### head & tail recursion

**Tail Recursion:** 
 `return recursive_call()`
- The recursive call is the final action
- Nothing happens after the recursive call

**Head Recursion:**
- Something happens after the recursive call
- You're using the result of the recursive call (like multiplying it)
- Example: factorial with `return n * factorial(n-1)` is head recursion because multiplication happens after the recursive call returns


## how to think
Break the problem into smaller instances of the same problem
Write the recurrence: Express the solution in terms of smaller instances.
Choose the base condition: Pick the smallest input where the answer is known to stop the recursion.

where to take which variables?
1. **Arguments** → Use for values needed in future recursive calls.  
2. **Inside function body** → Use for temporary, call-specific values.  
3. **Return** → Use to pass results back up the recursive chain.

it's totally fair to assume that in like 95% of recursive problems, you need to return something — either the result of the recursive call or something based on it.

Why? Because recursion is often used to build up or combine results from subproblems — and you do that via return

For binary search:  
`s, e` → **Arguments** → We need them in future recursive calls.  
`m` → **Inside function body** → It’s derived from `s` and `e`, used only in the current call.


function binarySearch(array1, target, s, e) {
  if (s > e) {
    return -1;
  }
  const m = Math.floor((s + e) / 2);
  if (target === array1[m]) {
    return m;
  }
  if(target<array1[m]){
    return binarySearch(array1,target,s,m-1)
  }
  if(target>array1[m]){
    return binarySearch(array1,target,m+1,e)
  }
}
const array=[2,5,8,10,15,16]
const target= 3
console.log(binarySearch(array,target,0,array.length-1))


// `s`, `e` are sent to each function call because based on them, `m` is calculated for each function.  
// `array` is sent so that based on `m`, we can access the element.  
// `target` is sent because in each search we are checking if `arr[m] === target`.  
// `arr[m] === target` → this is the line that actually matching the target  
// `s`, `e` are just changing the `m` value so that `m` keeps moving closer to the target in each function call, and either finds it or crosses the array and returns `-1`.



## core concepts
The target element inside an array is searched linearly from the start index to the entire range of the array. That’s why it’s called linear search—search is happening in a straight line, so O(n).

In binary search, we split the array into 2 in each iteration. That’s why it’s called binary search. Time complexity is O(log n) since in each iteration, the input array size gets halved.

But to implement binary search:

We need random access, meaning we need to jump to any index in constant time. This is possible with arrays, not with linked lists.

The array needs to be sorted.

That’s why binary search is problematic. Because to check if the array is sorted or not, we need to look at every element → that results in a linear search again.

If we skip that check and directly sort the array, then sorting algorithms on average take O(n log n) — which is worse than O(n) for a one-time search.

So if you’re searching your data only once, linear search is the best choice.

But if the data is intended to be searched multiple times, then it’s worth spending time to sort it first, and then use binary search for better performance.

### recursion vs iteration

- Recursion is easier to write but uses more memory and has call stack overhead.  
- Iteration is more efficient in both time and space.  
- Use recursion for simplicity and readability when performance isn't critical.  
- Use iteration for performance-critical or memory-sensitive applications.

ex- In time-critical systems like airbag deployment in cars, recursion is not safe. In such systems, every millisecond matters, so iteration or low-level optimized code is used.

## Memoization
function fibon(n, memory = {}) {
  if (n < 2) return n;
  if (memory[n]) return memory[n];
  
  memory[n] = fibon(n - 1, memory) + fibon(n - 2, memory);
  console.log(memory);
  return memory[n];
}

console.log(fibon(4));

**When the initial function call is made with the `memory` object, all subsequent recursive calls share this same `memory` object. The memory object in RAM keeps its state for all recursive calls.**
**so, Whenever a function updates the memory object, the next function call uses the latest updated memory object.**This is because objects are stored in the heap in JS. So whenever a function gets called, it's getting called with the same object reference. That means the function always gets the latest value.
It’s like every function is updating one object — that object reference is shared with all functions. So when a function is called, it gets the latest version of the object because it's working with the reference, not a copy. So it always has access to the current object.


### Detailed Step-by-Step Explanation
Let's break down the code step by step for `fibon(4)`.

### Initial Call
1. **Input**: `fibon(4, {})`
2. **Function Call Stack**: `fibon(4)`
3. **Condition**: `n < 2` is `false`, `memory[4]` is `undefined`.
4. **Action**: Compute `fibon(3, {}) + fibon(2, {})`.

### First Recursive Call: `fibon(3, {})`
1. **Input**: `fibon(3, {})`
2. **Function Call Stack**: `fibon(4) -> fibon(3)`
3. **Condition**: `n < 2` is `false`, `memory[3]` is `undefined`.
4. **Action**: Compute `fibon(2, {}) + fibon(1, {})`.

### Second Recursive Call: `fibon(2, {})`
1. **Input**: `fibon(2, {})`
2. **Function Call Stack**: `fibon(4) -> fibon(3) -> fibon(2)`
3. **Condition**: `n < 2` is `false`, `memory[2]` is `undefined`.
4. **Action**: Compute `fibon(1, {}) + fibon(0, {})`.

### Third Recursive Call: `fibon(1, {})`
1. **Input**: `fibon(1, {})`
2. **Function Call Stack**: `fibon(4) -> fibon(3) -> fibon(2) -> fibon(1)`
3. **Condition**: `n < 2` is `true`.
4. **Return**: `1`
5. **Function Call Stack**: `fibon(4) -> fibon(3) -> fibon(2)`

### Fourth Recursive Call: `fibon(0, {})`
1. **Input**: `fibon(0, {})`
2. **Function Call Stack**: `fibon(4) -> fibon(3) -> fibon(2) -> fibon(0)`
3. **Condition**: `n < 2` is `true`.
4. **Return**: `0`
5. **Function Call Stack**: `fibon(4) -> fibon(3) -> fibon(2)`

### Back to `fibon(2, {})`
1. **Memory Update**: `memory[2] = 1 + 0 = 1`
2. **Return**: `1`
3. **Function Call Stack**: `fibon(4) -> fibon(3)`
4. **Memory State**: `{2: 1}`

### Fifth Recursive Call: `fibon(1, {2: 1})`
1. **Input**: `fibon(1, {2: 1})`
2. **Function Call Stack**: `fibon(4) -> fibon(3) -> fibon(1)`
3. **Condition**: `n < 2` is `true`.
4. **Return**: `1`
5. **Function Call Stack**: `fibon(4) -> fibon(3)`

### Back to `fibon(3, {2: 1})`
1. **Memory Update**: `memory[3] = 1 + 1 = 2`
2. **Return**: `2`
3. **Function Call Stack**: `fibon(4)`
4. **Memory State**: `{2: 1, 3: 2}`

### Sixth Recursive Call: `fibon(2, {2: 1, 3: 2})`
1. **Input**: `fibon(2, {2: 1, 3: 2})`
2. **Function Call Stack**: `fibon(4) -> fibon(2)`
3. **Condition**: `memory[2]` is `true`.
4. **Return**: `1`
5. **Function Call Stack**: `fibon(4)`

### Back to `fibon(4, {2: 1, 3: 2})`
1. **Memory Update**: `memory[4] = 2 + 1 = 3`
2. **Return**: `3`
3. **Function Call Stack**: ``
4. **Memory State**: `{2: 1, 3: 2, 4: 3}`

### Final Output
- **Output**: `3`
- **Console Logs**:
  ```javascript
  {2: 1}
  {2: 1, 3: 2}
  {2: 1, 3: 2, 4: 3}
  ```

### algorithm

### fibonacci  
prev, curr, next approach: time O(n), space O(1) (it only stores 3 variables total, regardless of n)
Recursive with memory: time O(n), space O(n) callstack + memory = O(n) + O(n) = O(n)
Recursive without memory: time O(2^n),because in each level it calls fn in 2^n rate,2,4,8,16 times this way, that is why o(2^n), space O(n) due to callstack
Array approach: time O(n), space O(n)

Brute force = Trying every possibility to find the solution
Linear Search is a brute force approach because it checks every element in the list one by one until it finds the target or finishes checking all elements.

Divide and Conquer Approach
- Divide the problem into smaller subproblems.
- Conquer each subproblem recursively.

ex- 
 Binary Search: Divide the search space, discard one half, continue searching in the remaining half

### Searching
Binary search is called "binary" because in each iteration, the search space is divided into two equal parts (binary means "two").

### Sorting
#### Bubble sort
3️⃣ Why it is called Bubble Sort?
Because:
The heavier (larger) elements sink to the bottom (end of the array)
The lighter (smaller) elements float to the top (beginning of the array)similar to how air bubbles rise through water.

Outer loop → for passes (total n-1 passes).
Inner loop → for comparing neighbors and swapping if left > right.

n= array.length

outer loop --> < n-1
why we need n-1 passes?
Because after pushing all bigger elements to the right side, at n-1 passes the smallest element left at the start is already in the correct position. So after n-1 passes, the array becomes sorted —> that's why we need n-1 passes.
this n-1 is maximum, array can be sorted before n-1

inner loop --> < n-1-i
"n-1-i" avoids comparing with already sorted elements at the end.
When i = 0:
Compare till n-1-0 → because last element (biggest) is in place, no need to touch.

When i = 1:
Compare till n-1-1 → last two elements sorted already, no need to touch.

When i = 2:
Compare till n-1-2 → last three sorted, no need to touch.

### stack

#### **1. What is a Stack?**  
- **LIFO (Last In, First Out)** structure.  
- Operations happen **only at the top**.  

#### **2. Core Operations**  
- **`push(x)`** → Insert `x` at the top.  
- **`pop()`** → Remove and return the top element.  
- **`peek()`** → View top element (no removal).  
- **`isEmpty()`** → `True` if stack is empty.  
- **`isFull()`** → `True` if stack reaches max capacity (if bounded).  

#### **3. Key Use Cases**  
- **Function calls** (call stack).  
- **Undo/Redo** operations.  

#### **4. Critical Rules**  
✔ **No random access** (only top is accessible).   no random read or write
✔ **O(1) time** for `push`, `pop`, `peek` (if properly implemented).  
✔ **Overflow** (full stack) & **Underflow** (empty stack) must be handled.  

### Queue
fifo ds
addition at the end and remove the element from the front
so in queue there are 2 ends, start - from where we remove, end - from where we add

enqueue: add at the end
dequeue: remove from the front
front: view the 1st element
rear: view the last/top element
isEmpty: checks if queue is empty or not

no random access, no random read write, only add at the end & remove from the start
queue full or empty must be handled

### Linear Queue vs Circular Queue

* **Linear Queue**: `dequeue()` → **shifts array** (O(n)).
* **Circular Queue**: `dequeue()` → **no shift**, just move `front` (O(1)), deleted element stays in memory.

### Other than that:

* ✅ `enqueue`, `front`, `rear` operations are **logically same**, but implemented **more efficiently** in circular queue using modulo.

This is why circular queues are preferred in most practical applications - they maintain O(1) time complexity for all basic operations

**In linear queue:**
- front = 0 always 
- rear = last element 
- So here front always points to 0th position of array, so we can use only 1 pointer or even use no pointer and use currentSize as rear pointer, since here front and rear do not move - always points to 1st element of array and last element of array so with only currentSize we can implement linear queue

**In circular queue:**
- front = tracks first element of the queue (not necessarily 0th position of array)
- rear = often points to next empty index (where next element will be enqueued)
- So here we need to use 2 pointers apart from currentSize since both the pointers are constantly moving

 in circular queues, both front and rear can be anywhere in the array and move independently, so we must maintain both pointers to know where the queue actually starts and ends within the  array.
 When you enqueue, rear moves forward (rear = (rear + 1) % size) and count also increases.
 When you dequeue, front moves forward (front = (front + 1) % size) but count decreases.

#### optimized circular queue-
When we add the last element, rear should be 0, because rear points to next empty index so it should go to 0 when we added the last element. Now after that, can we enqueue at 0th index or not? That depends on whether count reaches max size or not.
Similarly when we remove the last element, front should be 0. Now after that, can we dequeue or not? That depends on whether the count remains 0 or not.

class CircularQueue {
  constructor(size) {
    this.maxSize = size;
    this.items = new Array(size);
    this.count = 0;
    this.front = 0;
    this.rear = 0;
  }
  enqueue(value) {
    if (this.count === this.maxSize) {
      console.log("Queue is full");
      return;
    }
    this.items[this.rear] = value;
    this.rear = (this.rear + 1) % this.maxSize;
    this.count++;
  }
  dequeue() {
    if (this.count === 0) {
      console.log("Queue is empty");
      return;
    }
    const removed = this.items[this.front];
    this.items[this.front] = undefined;
    this.front = (this.front + 1) % this.maxSize;
    this.count--;
    return removed;
  }
}

const a = new CircularQueue(5);
a.enqueue(10);
a.enqueue(20);
a.enqueue(30);
a.enqueue(40);

console.log(a.dequeue());
console.log(a.dequeue());
console.log(a.dequeue());
console.log(a.dequeue());
console.log(a.dequeue());

a.enqueue(40);
console.log(a);


In linear queue, we use currentSize for enqueue and dequeue both. For enqueue we add element at currentSize index, and when we dequeue we delete the 1st element and move the whole array and reduce current size. So let's say size=3. I enqueued 22,23,24 then I ran dequeue so 22 gets deleted so currentSize=2, and enqueued 999 so this 999 gets added at the end of that array [23,24,999] which is correct in queue - enqueue happened at the end.
In circular queue size=3, I enqueued 22,23,24, then I ran dequeue so 22 gets deleted, and enqueued 999. This 999 gets added at the start of the array [999,23,24]. Here array wise 999 added at start but queue wise it added at the end, since it is circular and represented in linear structure that is why it seems like that. The rear pointer determines where the "end" actually is, not the array index.
Similarly wherever the front is, that is start of the queue not array index, so enqueue always happens at the end of queue and dequeue happens always at start of the queue.

front === rear can mean both empty AND full! That's why we need currentSize to distinguish between them:
currentSize === 0 → Empty
currentSize === maxSize → Full
front & rear these automatically become equal if queue is full or empty so no need to check that separately - currentSize alone tells us everything we need to know about the queue's state.

### Selection sort
Selection sort is called "selection" because it repeatedly selects the smallest (or largest) element from the unsorted portion and places it in its correct position.

Selection sort and bubble sort both have time complexity O(n²) and space complexity O(1), but selection sort is better because for the same array, selection sort makes much fewer swaps because it first finds the correct index, then swaps it once, whereas bubble sort keeps swapping until each element reaches its correct position. Thus selection sort is better because fewer swaps = fewer memory operations = faster execution.

### Insertion sort
Why it's called "Insertion" Sort:
It takes each unsorted element one by one and inserts it into its correct position within the already sorted portion of the array.

**When array is small and nearly sorted**, insertion sort is better because even though it has to shift elements, there aren't many shifts needed.

**But if array is too big and not at all sorted**, then among the 3, selection sort is better because for each i it does only 1 swap instead of shifting all elements like insertion sort does. So less memory operations for large completely unsorted arrays compared to insertion sort.

**Bubble sort is always the poorest** since it always does unnecessary swaps regardless of array size, partially sorted or not at all sorted, so always has the biggest memory operations.

**Summary:**
- **Small/nearly sorted → Insertion sort wins**
- **Large/completely random → Selection sort wins** 
- **Bubble sort → Always loses**

# Sorting Algorithms Comparison
**Array: [1, 2, 10, 5]**

## Bubble Sort
**Pass 1:**
- 1 compared with 2 ✓
- 2 compared with 10 ✓  
- 10 compared with 5 → swap 10 and 5
- **Operations: 4**

**Pass 2:**
- 1 compared with 2 ✓
- 2 compared with 5 ✓
- **Operations: 2**

**Pass 3:**
- 1 compared with 2 ✓
- **Operations: 1**

**Total = 7 operations**

## Selection Sort
**Pass 1:** Find min from [1,2,10,5]
- 1 compared with 2, 1 compared with 10, 1 compared with 5
- **Operations: 3**

**Pass 2:** Find min from [2,10,5]  
- 2 compared with 10, 2 compared with 5
- **Operations: 2**

**Pass 3:** Find min from [10,5]
- 10 compared with 5 → swap 10 and 5
- **Operations: 2**

**Pass 4:** Last element 10 remains in place
- **Operations: 0**

**Total = 7 operations**

## Insertion Sort
**Insert 2:**
- 2 compared with 1, already in place
- **Operations: 1**

**Insert 10:**
- 10 compared with 2, already in place  
- **Operations: 1**

**Insert 5:**
- 5 compared with 10 → shift 10
- 5 compared with 2 → stop, put 5 in position
- **Operations: 3**

**Total = 5 operations**
---
## Conclusion
That is why all 3 have time complexity of **O(n²)** and space complexity of **O(1)**, but still **insertion sort is better** for partially sorted arrays.

# Sorting Algorithms Quick memory Notes

## Bubble Sort
- **Loops:** i=0 to lastIndex-1, j=0 to lastIndex-1-i
- **Action:** Compare j with j+1, swap if left > right
- **Result:** Biggest element moves to end each pass

## Selection Sort
- **Loops:** i=0 to length, j=i+1 to length (forward)
- **Action:** Compare array[j] with array[minIndex], update minIndex if smaller, then swap array[i] with array[minIndex]
- **Result:** Builds sorted part from left

## Insertion Sort
- **Loops:** i=1 to length, j=i-1 to 0 (backward)
- **Action:** Compare array[j] with temp, shift array[j] to array[j+1] if bigger, then insert temp at array[j+1]
- **Result:** Inserts each element in right position

# topK elements from array (using bucket sort)
**Nested loop means O(n²) because inner loop for each j it runs for all i of outer loop that is why O(n²), but here each bucket is not running for all buckets, each bucket runs once for itself, inner loop just extracts the element from that bucket not run that bucket for all i's that is here it is O(n) not O(n²)**

**But wait, in worst case inner loop keeps extracting all elements from all buckets, so this also huge time complexity right?**

* **We can only extract what we put in!**
* Original array has n elements
* We put those same n elements into buckets
* We can only extract those same n elements back out
* **Total extractions = n (not n²)**

*The third nested loop (outer + inner together) is O(n), not separate O(n) + O(n). the outer loop and inner loop they run combine n times, making the complexity O(n).

If you take that array and put a simple loop, it will run n times.
The inner loop & outer loop in the code also runs total n times despite being nested.
that is why O(n)

**So,**

**Time Complexity: O(n)**
* First loop counts each number: O(n)
* Second loop fills buckets: O(n)
* Third nested loop gets top k: O(n) **[This includes both outer and inner loop together]**
* Total: O(3n) ~ O(n)

**Space Complexity: O(n)**
* `map` object stores each unique number: O(n)
* `bucketsArray` has n+1 slots: O(n)
* `result` array stores k elements: O(k)
* Total: O(n)


### Quick Sort
# Corrected QuickSort Analysis Notes (Solution 1)

## Issues with First QuickSort Implementation:
1. For already sorted subarray recursive calls happening which leads to more operations
2. Because of left,right arrays space complexity is **O(n)** and call stack adds **O(n)** more space (worst case) or **O(log n)** (average case)
3. Because of too many recursive calls there is risk of stack overflow

## Time Complexity Analysis:
**Worst case:** O(n²) - n recursion levels × n loop work per level
**Average case:** O(n log n) - log n recursion levels × n loop work per level

## Space Complexity Analysis:
Space complexity: average O(n), worst-case O(n²).

### Hybrid QuickSort

Small arrays: quicksort Overhead(recursion + partitioning + swapping + O(n log n)) > insertion sort Complexity O(n²)
Large arrays: insertion sort Complexity O(n²) > quicksort [Overhead + O(n log n) complexity]
That's why around 10-15 elements the algorithm switches from insertion ←→ quicksort!

why to choose insertion sort in hybrid sort?
For small completely unsorted arrays: Selection sort beats (insertion, quick, bubble) in place sorting

For small partially sorted/already sorted arrays: Insertion sort beats (selection, quick, bubble) in place sorting

For small arrays, the 2 simplest in-place sorting algorithms are insertion sort and selection sort,

- Already Sorted Array [1,2,3,4,5,6] -> [1,2,3,4,5,6]

Insertion Sort:
Comparisons: 5
Swaps: 0
Total Operations: 5

Selection Sort:
Comparisons: 15
Swaps: 0
Total Operations: 15
- 🏆 Insertion Sort wins by 200.0% margin!

- Completely Reverse Sorted [6,5,4,3,2,1] ->  [1,2,3,4,5,6]
Insertion Sort:
Comparisons: 20
Swaps: 15
Total Operations: 35

Selection Sort:
Comparisons: 15
Swaps: 3
Total Operations: 18
- 🏆 Selection Sort wins by 94.4% margin!

-  Partially Sorted [1,2,5,3,4,6] -> [1,2,3,4,5,6]
Insertion Sort:
Comparisons: 7
Swaps: 2
Total Operations: 9

Selection Sort:
Comparisons: 15
Swaps: 2
Total Operations: 17
- 🏆 Insertion Sort wins by 88.9% margin!

- Random Unsorted [4,1,6,2,5,3] -> [1,2,3,4,5,6]
Insertion Sort:
Comparisons: 12
Swaps: 7
Total Operations: 19

Selection Sort:
Comparisons: 15
Swaps: 3
Total Operations: 18
- 🏆 Selection Sort wins by 5.6% margin!

Insertion Sort wins average: (200.0 + 88.9) ÷ 2 = 144.45% margin when it wins
Selection Sort wins average: (94.4 + 5.6) ÷ 2 = 50.0% margin when it wins
That's why hybrid sort uses insertion sort - considering on average we get partly sorted data (Most real-world data has some existing order), and insertion sort handles the common case (partial sorting) much better than selection sort.
and
Selection sort's advantage on unsorted data is marginal
Insertion sort's advantage on sorted/partially sorted data is significant

Since most real-world data tends to have some existing order, the hybrid algorithm chooses insertion sort because its big wins on common cases outweigh its small losses on worst cases

# why balanced partitions means less recursive call?

- unbalanced 
Call 1: [25,24,23,22,21,20] → pivot=25 → splits into [] and [24,23,22,21,20]
Call 2: [24,23,22,21,20] → pivot=24 → splits into [] and [23,22,21,20] 
Call 3: [23,22,21,20] → pivot=23 → splits into [] and [22,21,20]
Call 4: [22,21,20] → pivot=22 → splits into [] and [21,20]
Call 5: [21,20] → pivot=21 → splits into [] and [20]
Call 6: [20] → done (single element)

6 recursive calls total, going 6 levels deep

Step 1: |quickSort([25,24,23,22,21,20])|                    Depth: 1
Step 2: |quickSort([25,24,23,22,21,20])|
        |quickSort([24,23,22,21,20])   |                    Depth: 2
Step 3: |quickSort([25,24,23,22,21,20])|
        |quickSort([24,23,22,21,20])   |
        |quickSort([23,22,21,20])      |                    Depth: 3
Step 4: |quickSort([25,24,23,22,21,20])|
        |quickSort([24,23,22,21,20])   |
        |quickSort([23,22,21,20])      |
        |quickSort([22,21,20])         |                    Depth: 4
Step 5: |quickSort([25,24,23,22,21,20])|
        |quickSort([24,23,22,21,20])   |
        |quickSort([23,22,21,20])      |
        |quickSort([22,21,20])         |
        |quickSort([21,20])            |                    Depth: 5
Step 6: |quickSort([25,24,23,22,21,20])|
        |quickSort([24,23,22,21,20])   |
        |quickSort([23,22,21,20])      |
        |quickSort([22,21,20])         |
        |quickSort([21,20])            |
        |quickSort([20])               |                    Depth: 6 MAX


- balanced 
quickSort([25,24,23,22,21,20]) → pivot=22 → left=[21,20], right=[25,24,23]
quickSort([21,20]) → pivot=20 → left=[], right=[21]
quickSort([21]) → done
quickSort([25,24,23]) → pivot=24 → left=[23], right=[25]
quickSort([23]) → done
quickSort([25]) → done

Same 6 calls, but now only 4 levels deep instead of 6

Step 1: |quickSort([25,24,23,22,21,20])|                    Depth: 1
Step 2: |quickSort([25,24,23,22,21,20])|
        |quickSort([21,20])            |                    Depth: 2
Step 3: |quickSort([25,24,23,22,21,20])|
        |quickSort([21,20])            |
        |quickSort([21])               |                    Depth: 3 MAX
Step 4: |quickSort([25,24,23,22,21,20])|
        |quickSort([25,24,23])         |                    Depth: 2
Step 5: |quickSort([25,24,23,22,21,20])|
        |quickSort([25,24,23])         |
        |quickSort([23])               |                    Depth: 3 MAX
Step 6: |quickSort([25,24,23,22,21,20])|
        |quickSort([25,24,23])         |
        |quickSort([25])               |                    Depth: 3 MAX

The balanced splits don't reduce the total number of recursive calls - they reduce how deep the recursion goes.

Depth = how many function calls are on the stack at the same time
Balanced = shorter depth = less memory used
Unbalanced = deeper depth = more memory used, risk of stack overflow

**Balanced splits give O(log n) depth because:**
Elements are distributed to both left and right parts. Left part executes first, gets popped from call stack, then right part executes. Since only one side is on the call stack at a time, depth reduces roughly by half.

**Unbalanced splits create more depth because:**
All elements go to one side (other side is empty). All recursive calls for that single side accumulate on the call stack simultaneously, increasing depth drastically.

**Summary:**
- **Balanced**: Left OR right on stack at a time → reduced depth
- **Unbalanced**: All calls on one side stack up together → increased depth

- **Balanced:** Each level cuts the problem in half → **log n levels**
- **Unbalanced:** Each level only removes one element → **n levels**

That's why balanced partitions (from good pivots) give us O(n log n) while unbalanced partitions give us O(n²)!

that selecting good pivot is very imp
So this part here we actually select proper pivot by ensuring that 
**arr[low] ≤ arr[mid] ≤ arr[high]**

const mid = Math.floor((low + high) / 2);
  if (arr[mid] < arr[low]) swap(arr, low, mid);
  if (arr[high] < arr[low]) swap(arr, low, high);
  if (arr[high] < arr[mid]) swap(arr, mid, high);

This is important because this way we choose a better pivot which makes sure of balanced partitions which ensures fewer recursive calls.

With these 3 lines we actually sort low, mid, high and then choose pivot as mid.

**Why mid?**
- **For low:** Most elements > low → unbalanced partition
- **For high:** Most elements < high → unbalanced partition  
- **Bad pivots**

**For mid:** Balanced partition → good pivot

We sort them to **find the median value**, which makes the best pivot choice.

- better pivot → balanced partitions → fewer recursive calls → better performance!

**then mid Why move to end?**

The partition algorithm expects the pivot to be at `arr[high]` (the last position). The algorithm compares all elements from `low` to `high-1` against `arr[high]`, then puts the pivot in its final correct position.

If the pivot was in the middle somewhere, the algorithm would get confused about what to compare against and where to place elements.

So: median selection → move to end → partition can work properly.

```js
function quickSort(arr, low = 0, high = arr.length - 1) {
  if (low < high) {
    <!-- // Use insertion sort for small subarrays (optimization) -->
    if (high - low < 10) {
      insertionSort(arr, low, high);
      return arr;
    }
    
    const pi = partition(arr, low, high);
    quickSort(arr, low, pi - 1);
    quickSort(arr, pi + 1, high);
  }
  return arr;
}

function partition(arr, low, high) {
  <!-- // Median-of-three pivot selection for better performance -->
  const mid = Math.floor((low + high) / 2);
  if (arr[mid] < arr[low]) swap(arr, low, mid);
  if (arr[high] < arr[low]) swap(arr, low, high);
  if (arr[high] < arr[mid]) swap(arr, mid, high);
  swap(arr, mid, high); // Move median to end
  
  const pivot = arr[high];
  let i = low - 1;
  
  for (let j = low; j < high; j++) {
    if (arr[j] <= pivot) {
      i++;
      swap(arr, i, j);
    }
  }
  swap(arr, i + 1, high);
  return i + 1;
}

function insertionSort(arr, low, high) {
  for (let i = low + 1; i <= high; i++) {
    const key = arr[i];
    let j = i - 1;
    while (j >= low && arr[j] > key) {
      arr[j + 1] = arr[j];
      j--;
    }
    arr[j + 1] = key;
  }
}

function swap(arr, i, j) {
  [arr[i], arr[j]] = [arr[j], arr[i]];
}
```
swap(mid, high); // meaning: put pivot at end
swap(high, mid); // put end into mid (wrong!)
logic gives same output, but semantics (intention) is wrong, which can break logic in more complex cases.

base conditions
**Condition 1**: `low >= high` directly returns (subarray ≤ 1 element). **Condition 2**: `high - low < 10` calls insertion sort and returns immediately, avoiding recursion for small subarrays.

**1st solution (O(n) space):**
- At each recursive level, you create left + right arrays
- Left array + right array = total n elements at that level
- Even though there are multiple levels, **at any given time** only one level is actively using space
- When you go deeper, the previous level's arrays are still there, but the **total space used across all active levels is still O(n)**
- So space complexity = O(n)

**2nd solution (O(log n) space):**
- No new arrays created (in-place)
- Only recursive call stack uses space
- Recursive call depth reduces to O(log n) due to balanced splits
- So at any time, only O(log n) function calls are on the stack
- So space complexity = O(log n)

### time & space complexity
Even with median-of-three pivot selection and hybrid optimization, the algorithm still has:

**Average case:** Θ(n log n) time, O(log n) space (due to call stack)
**Worst case:** O(n²) time, O(n) space (due to call stack)

The intelligent pivot selection and insertion sort optimization make the worst case much less likely but don't eliminate it - unbalanced partitions can still occur with specially crafted inputs.

**The second solution actually does 2 things:**

**a.** Makes the quick sort in-place so no new array is created so O(1) - that is done by those low, high and partition algorithm

**b.** Creates balanced splits so that recursive call levels reduce roughly by half, so time complexity becomes O(n log n) from O(n²) and space becomes O(log n) due to call stack space, and this is done by those intelligent selection of pivot median-of-three

### Quick sort vs Merge sort

**Quick Sort Process:** In Quick Sort, we work with the entire array in each recursive call and select a pivot element within that array. Based on this pivot, we partition the array by placing elements smaller than the pivot on the left side and elements greater than the pivot on the right side. This partitioning happens first in each recursive call - we sort/arrange the elements relative to the pivot, then recursively process the left and right subarrays. The key issue is that since we partition first (around pivot) and then divide, the recursive depth depends entirely on how well the pivot splits the array. Even with techniques like median-of-three pivot selection, there's always a possibility of getting unbalanced splits where most elements end up on one side. In the worst case, all recursive calls could stack up simultaneously in the call stack, creating a risk of stack overflow with O(n) recursive calls, and since each call performs O(n) work for partitioning, this leads to O(n²) time complexity.

**Merge Sort Process:** In Merge Sort, we take a completely different approach by immediately dividing the array in half without doing any sorting first. We keep dividing recursively until each subarray has length ≤ 1, then we start the merging process from bottom to top. In Merge Sort, we keep splitting evenly in each recursive call until it becomes ≤ 1. Since now both halves have ≤ 1, we start merging. When array length equals 1, it means it's already sorted, so we merge these already sorted pieces and return to the half that called us. Similarly, we take the other half and keep dividing until it becomes ≤ 1, so means both half is already sorted so we merge it then we return to who called us. now we have both halves are sorted arrays, then again we merge them. So always we divide then sort. During merging, we combine two sorted subarrays into one larger sorted array. Since we divide first and sort later, the recursive depth is always guaranteed to be O(log n) because we're always splitting the array exactly in half. The call stack never risks overflow because the division is predictable and balanced - we always have log n levels of recursion regardless of the input data.

**Key Visualization:** Picture Quick Sort as "arrange then divide" - you organize around a pivot first, which might create unbalanced splits, leading to deeper recursion. Picture Merge Sort as "divide then sort" - you split evenly first (guaranteed balanced), then merge sorted pieces together, ensuring predictable O(log n) depth. This fundamental difference in approach (arrange-first vs divide-first) determines why Quick Sort can degrade to O(n²) with O(n) stack depth in worst cases, while Merge Sort maintains O(n log n) with guaranteed O(log n) stack depth.


**Quick Sort (with new arrays with highly unbalanced partitions) space complexity:**

**Worst case:** O(n²) because if we take 16 length array reverse sorted, total space at deepest moment: 16 + 15 + 14 + 13 + 12 + 11 + 10 + 9 + 8 + 7 + 6 + 5 + 4 + 3 + 2 + 1 = 136 elements. Original array was 16 elements. Maximum space used = 136 elements = 8.5 × n. But if we take 50M length array reverse sorted then at deepest level this multiplier will reach close to n/2, that is worst case quick sort space complexity is O(n²) for arrays + O(n) callstack = O(n²).

callstack = O(n), n-1 recursive calls will happen and at worst case highly unbalanced reversed sorted array all n-1 recursive calls go to callstack at same time that is why O(n) call stack.

**Average case:** O(n) since 8.5×n = O(n) since we ignore constants, so O(n) + O(log n) for callstack = O(n) for average case.

if balanced partitions happen then n-1 recursive calls will not go at same time, that is why in avg case balanced split it is logn.

**For in-place partitioning quicksort:**

**Worst case:** Array space is O(1) + O(n) callstack = O(n)

**Average case:** Array space is O(1) + O(log n) callstack = O(log n)


In merge sort also n-1 recursive calls will happen but difference is all of these n-1 calls will never in any situation go to callstack at same time. For 30 elements only 5 will go to callstack at same time, for 50M elements only 26 recursive calls go to callstack at same time, so callstack depth will always be log n in merge sort. In each recursive call we will create subarrays.

### space complexity

**Short array: [4,3,2,1]**

**MERGE SORT:**
```
Maximum: [4,3,2,1] + temporary arrays = ~8 elements  
Multiplier: 8÷4 = 2×
```
**QUICK SORT:**
```
Arrays: [4,3,2,1] + [3,2,1] + [2,1] + [1] = 4+3+2+1 = 10 elements
Multiplier: 10÷4 = 2.5×
```

**For different sizes:**

**100 elements:**
- Merge Sort: ~200 elements → **2× multiplier**
- Quick Sort: 100+99+98+...+1 = 5,050 elements → **50.5× multiplier**

**1K elements:**
- Merge Sort: ~2000 elements → **2× multiplier**
- Quick Sort: 1000+999+998+...+1 = 500,500 elements → **500.5× multiplier**  

**50M elements:**
- Merge Sort: ~100M elements → **2× multiplier**
- Quick Sort: 50M+49M+48M+...+1 = ~1.25×10¹⁵ elements → **25M× multiplier**

**Key Point:**
- **Merge Sort:** Multiplier stays fixed at **~2×**, so we ignore constant and get **O(n)**
- **Quick Sort:** Multiplier keeps increasing (2.5× → 50.5× → 500.5× → 25M×) until it reaches **n/2** (which is the maximum possible), making it **O(n²)**

for merge sort, the space complexity is O(n) due to the auxiliary arrays needed for merging, and the call stack is O(log n), but the dominant term is O(n)
That's why Quick Sort is O(n²) and Merge Sort is O(n) space!

### summary
here in quicksort algorithm in worst case space complexity is O(n²), and it is because in worst case with completely unbalanced splits the recursion depth is O(n) and at each level we create arrays totaling O(n) elements, leading to O(n²) total space. here n² means it does not mean if array length=8 exactly 64 elements are created; here n² means when input grows the total number of elements created is roughly n², not exactly n², but close to it. in quick sort when unbalanced partitions happen, all the recursive calls happen one after another without reusing space from previous calls, which is why the total space used can be as high as n² in the worst case.

in merge sort algorithm in worst case space is O(n), and it does not mean exactly n elements are created at once. it may create total n + n/2 elements, or n + n/2 + n/4 elements, which adds up to about 2n, so O(n) when we ignore the smaller terms. here we only merge one level at a time and can reuse space, which is why the total space used is around n or a little more, but still O(n).
### print subarray with maximum subarray sum

We start from index 0, assuming the best subarray starts and ends there: `start = end = tempStart = 0`. From `i = 1`, we check:
→ Should we **start new** (`array[i] > curr + array[i]`)
→ Or **extend** (`curr + array[i] > array[i]`)?

✅ tempStart is updated tempStart = i only when we start fresh (array[i] > curr + array[i])
✅ start updates only when a new best is found (i.e., curr > max), and **start** value is set whatever tempStart was last set.
✅ unlike start, end got updated with current element index~~,~~ every time when a new best is found~~,~~**.**
✅ This way, the subarray grows

we start of thinking that max subarray is s=0,e=0,temp=0 then basically temp will update every time when array[i] alone is better than array[i]+curr, temp will hold that index. but s will only update when this fresh start (temp) actually is the new maximum until now, so s does not change immediately when array[i] wins, it only gets updated when array[i] wins and this win makes a new maximum until now. when array[i]+curr wins, we check if this value is the new maximum until now, if yes then we update e with current index, and s also gets updated by the last temp. so s only gets updated with current index when array[i] > array[i]+curr and array[i] is the new maximum. e gets updated with current index every time array[i]+curr > array[i] and this value is the new maximum. so this way s gets locked in and e keeps moving to draw the subarray.

### mergeSort
we have taken array dividing into 2 pieces and recursively keeps calling with those parts and keeps dividing, inside the fn if arr.length <=1 we return the array, if inside the fn array.length >1 then we pass the left,right to merge and return whatever merge result meaning if arr.length>1 then we sort the array and merge then return from each recursive call

# Merge Sort - Detailed Variable Tracking

Array: `[8, 3, 1, 7, 0, 10, 2, 5]`

## Function Calls with Variable States:

### **Call 1:** `mergeSort([8,3,1,7,0,10,2,5])`
```javascript
// array = [8,3,1,7,0,10,2,5]
// array.length = 8 > 1, so continue
// mid = Math.floor(8/2) = 4
// Need to call: mergeSort(array.slice(0,4)) and mergeSort(array.slice(4))
// This means: mergeSort([8,3,1,7]) and mergeSort([0,10,2,5])
```
**Status:** Waiting for `left` and `right` variables to be assigned

---

### **Call 2:** `mergeSort([8,3,1,7])` (This will become `left` variable in Call 1)
```javascript
// array = [8,3,1,7] 
// array.length = 4 > 1, so continue
// mid = Math.floor(4/2) = 2
// Need to call: mergeSort([8,3]) and mergeSort([1,7])
```
**Status:** Waiting for its own `left` and `right` variables

---

### **Call 3:** `mergeSort([8,3])` (This will become `left` variable in Call 2)
```javascript
// array = [8,3]
// array.length = 2 > 1, so continue  
// mid = Math.floor(2/2) = 1
// Need to call: mergeSort([8]) and mergeSort([3])
```
**Status:** Waiting for its own `left` and `right` variables

---

### **Call 4:** `mergeSort([8])` (This will become `left` variable in Call 3)
```javascript
// array = [8]
// array.length = 1 <= 1, so return array
// RETURNS [8]
```

**Now back in Call 3:**
```javascript
// left = [8] (just returned from Call 4)
// Still need right variable...
```

---

### **Call 5:** `mergeSort([3])` (This will become `right` variable in Call 3)
```javascript
// array = [3]  
// array.length = 1 <= 1, so return array
// RETURNS [3]
```

**Now back in Call 3:**
```javascript
// left = [8]
// right = [3] (just returned from Call 5)  
// return merge([8], [3])
```

---

### **Call 6:** `merge([8], [3])` (Called from Call 3)
```javascript
// left = [8], right = [3]
// i=0, j=0
// left[0]=8, right[0]=3
// 8 > 3, so result.push(3), j++
// i=0, j=1 -> j >= right.length, exit while loop
// return [...[3], ...[8].slice(0)] = [3,8]
// RETURNS [3,8]
```

**Call 3 completes:**
```javascript 
// RETURNS [3,8] (from merge)
```

**Now back in Call 2:**
```javascript
// left = [3,8] (just returned from Call 3)
// Still need right variable...
```

---

### **Call 7:** `mergeSort([1,7])` (This will become `right` variable in Call 2)
```javascript
// array = [1,7]
// array.length = 2 > 1, so continue
// mid = Math.floor(2/2) = 1  
// Need to call: mergeSort([1]) and mergeSort([7])
```

---

### **Call 8:** `mergeSort([1])` → **RETURNS [1]**

### **Call 9:** `mergeSort([7])` → **RETURNS [7]**

### **Call 10:** `merge([1], [7])` → **RETURNS [1,7]**

**Call 7 completes:** **RETURNS [1,7]**

**Now back in Call 2:**
```javascript
// left = [3,8]  
// right = [1,7] (just returned from Call 7)
// return merge([3,8], [1,7])
```

---

### **Call 11:** `merge([3,8], [1,7])`
```javascript
// Compare 3 vs 1 → 1 smaller → result = [1]
// Compare 3 vs 7 → 3 smaller → result = [1,3]  
// Compare 8 vs 7 → 7 smaller → result = [1,3,7]
// Add remaining 8 → result = [1,3,7,8]
// RETURNS [1,3,7,8]
```

**Call 2 completes:** **RETURNS [1,3,7,8]**

**Now back in Call 1:**
```javascript
// left = [1,3,7,8] (just returned from Call 2)
// Still need right variable...
```

---

### **Call 12:** `mergeSort([0,10,2,5])` (This will become `right` variable in Call 1)

Following the same pattern... this eventually **RETURNS [0,2,5,10]**

**Finally back in Call 1:**
```javascript
// left = [1,3,7,8]
// right = [0,2,5,10] (just returned from Call 12) 
// return merge([1,3,7,8], [0,2,5,10])
```

---

### **Final Call:** `merge([1,3,7,8], [0,2,5,10])`
```javascript
// Final result: [0,1,2,3,5,7,8,10]
```

**Key Point:** Each function waits for its `left` and `right` variables to be filled before it can call `merge()` and return!

- Space complexity:
At each level of recursion, we create arrays of sizes: n/2 + n/2, then n/4 + n/4 + n/4 + n/4, then n/8 + n/8 + ... etc. When you sum all these fractions across all levels: (n/2 + n/2) + (n/4 + n/4 + n/4 + n/4) + ... = n total space created from slicing at each of the log n recursion levels
It won't be log n * n because after each recursion call finishes that temporary space gets freed up and next recursive call space is replaced so we never take more than n, each recursion call space is replaced by next recursion call so never more than n space so space complexity is only n
and the return from the merge functions those arrays are the same temporary array during recursion, The temporary arrays that hold n elements during recursion ARE the same space that eventually becomes the returned result
so space complexity = n + log n = O(n)

- Time complexity: total level * work at every level
so, For time complexity:
log n levels of recursion. At each level, the merge operations process n/2 + n/2 then n/4 + n/4+n/4 + n/4 + n/8 + ... = n total elements being merged at every level, So total time = log n levels × n = O(n log n)

Balanced splits ensure that instead of all recursive calls stacking up linearly, only log n calls remain on the stack at any time due to tree height - for 30 calls, maximum 5 calls (log₂30) are stacked, preventing stack overflow and reducing space complexity from O(n) to O(log n). Quicksort uses median-of-3 to achieve this balance, giving mostly O(n log n) performance where recursive calls happen log n times, but it's not guaranteed - in worst case without balanced splits (always picking smallest/largest pivot), all 30 calls stack linearly causing O(n²) time and O(n) space with stack overflow risk. Merge sort always guarantees perfect balanced splits through exact half divisions, ensuring log n stack depth consistently, which provides guaranteed O(n log n) time and O(log n) space complexity regardless of input data.

# In-Place Merge Sort Complete Guide

## Key Concepts

### Pointer Setup
- `leftPointer = start` → tracks current position in left array
- `rightPointer = mid + 1` → tracks current position in right array  
- Both point to the **first index** of their respective arrays

### Pre-Merge Check: Early Exit Optimization
```javascript
if (arr[mid] <= arr[rightPointer]) return;
```

**Logic:**
- `arr[mid]` = **largest element** of left array (since left is sorted)
- `arr[rightPointer]` = **smallest element** of right array (since right is sorted)
- **If largest_left ≤ smallest_right** → entire array already sorted!
- **No work needed** → return immediately

### Merge Process: Insertion Sort Approach

**Case 1: Element in correct position**
- `arr[leftPointer] <= arr[rightPointer]` → leftPointer++

**Case 2: Need to move element**
1. Store `arr[rightPointer]` value
2. Shift elements right: `arr[i] = arr[i-1]`
3. Continue until `index == leftPointer`
4. Insert stored value at `leftPointer`
5. Update all pointers:
   - `leftPointer++` → done with this position
   - `rightPointer++` → done with this position  
   - `mid++` → boundary shifted (left array grew by 1)

## Recursive Execution Tree

```
mergeSort([5,2,4,6,1,3], 0, 5)
├── mergeSort([5,2,4], 0, 2)
│   ├── mergeSort([5,2], 0, 1) 
│   │   ├── mergeSort([5], 0, 0) ✅ BASE CASE
│   │   ├── mergeSort([2], 1, 1) ✅ BASE CASE
│   │   └── merge([5,2]) → [2,5]
│   ├── mergeSort([4], 2, 2) ✅ BASE CASE
│   └── merge([2,5,4]) → [2,4,5]
└── mergeSort([6,1,3], 3, 5)
    ├── mergeSort([6], 3, 3) ✅ BASE CASE
    ├── mergeSort([1,3], 4, 5)
    │   ├── mergeSort([1], 4, 4) ✅ BASE CASE
    │   ├── mergeSort([3], 5, 5) ✅ BASE CASE
    │   └── merge([1,3]) → [1,3]
    └── merge([6,1,3]) → [1,3,6]
└── merge([2,4,5,1,3,6]) → [1,2,3,4,5,6]
```

## Critical Guarantee

**Before calling `merge(arr, start, mid, end)`:**
- Array from `start` to `mid` is **already sorted** ✅
- Array from `mid+1` to `end` is **already sorted** ✅

- shifting process

Original: [7, 8, 9, 2, 5]
           ^        ^
          left     right

Step 1:   [7, 8, 9, 9, 5]  // 9 → position 3
               ↗   ↗

Step 2:   [7, 8, 8, 9, 5]  // 8 → position 2  
            ↗   ↗

Step 3:   [7, 7, 8, 9, 5]  // 7 → position 1
         ↗   ↗

Final:    [2, 7, 8, 9, 5]  // Insert 2 at position 0

why we need to mid++?

Since we are considering there are 2 virtual arrays left and right, so suppose shifting happens, so when shifting happens we take an element from right array and put it into left array, so the left array boundary is increased by 1 and right array boundary is decreased by 1, and both array boundaries are defined by mid - for left it's the end boundary and for right it's the initial boundary, so it's important to move the mid to show that okay left stole 1 element from right so left becomes from 2 elements to 3 elements, right becomes from 2 elements to 1 element. If we don't do that then we steal element from right and put it in left, but because of that without updating mid, the last element of the left would become part of right according to the boundary marker, and this can be very dangerous since now while comparing we will compare wrong elements of left with wrong elements of right.
That is why we MUST update the boundary marker (mid) to reflect the new sizes - when we move an element from right to left, we increment mid++ to properly reflect that the left subarray now has one more element and the right subarray has one fewer element.

## In-Place Merge Sort with Shifting/Rotation Complexity Analysis
- **Time:** O(n² log n)
  - The inner `while (index !== left)` loop shifts array elements and runs up to O(n) times for each iteration of the outer loop
  - This happens for each of the O(log n) levels in the recursion
  - Total: O(n) × O(log n) = O(n² log n)
- **Space:** O(log n) for the call stack

### Key Insight
When implementing in-place merge sort with shifting/rotation, it's always O(n² log n) because **you cannot achieve a true in-place merge sort with O(n log n) time complexity and O(1) space complexity.**

in-place merging of two sorted arrays without extra space requires atleast O(n²) time, which is why true O(1) space, O(n log n) time merge sort is impossible.

The LeetCode problem is a special case because in the nums1 array, empty slots are given, that is why we are able to do merge two sorted array in O(n) time and O(1) space, 

General in-place merge (two random arrays) [1,2,3] and [2,5,6]
where NO extra space available
To merge in-place, you must shift elements to make room, so we need to insert and shift:
Every insertion requires shifting → O(n) shifts per element
so, Repeat for each element → O(n²) total

# In-Place Quick Sort vs Merge Sort: Key Differences

Both Quick Sort and Merge Sort divide the array until length <= 1, but they approach sorting in opposite ways.

## Merge Sort: Divide First, Sort Later
In Merge Sort, we **always divide first, then sort and merge**. This means:
- We split the array into halves repeatedly
- Once we reach length <= 1, we start merging back up
- Since we always divide in the middle, we're **guaranteed** logn recursive depth
- However, the merge function takes O(n²) time due to the in-place shifting
- **Overall complexity: O(n² logn)**

## Quick Sort: Sort First, Divide Later  
In Quick Sort, we **first arrange/sort elements around a pivot, then divide**. This means:
- We partition the array first (arranging elements around pivot)
- Then we divide at the pivot point
- Since the pivot position depends on the data, we're **not guaranteed** it will be in the middle
- Even with median-of-3, we can't guarantee the pivot always hits the middle
- The partition function takes O(n) time
- **Overall complexity: O(n²)** in worst case

## Key Takeaway
- **Merge Sort:** Divide → Divide → Divide → Sort → Merge → Merge
- **Quick Sort:** Sort → Divide → Sort → Divide → Sort → Divide


**QuickSort Worst Case:**
- n=4 => 10 ≈ 4×4/2 = 8 (close enough with overhead)
- n=8 => 36 ≈ 8×8/2 = 32 (close enough)
- Pattern: **n×n/2** => (1/2)×n²
- Drop the constant (1/2): **O(n²)** 
- **O(n²) + O(n) (due to call stack depth in worst case) ==> O(n²)** ✅

**MergeSort Worst Case:**
- n=4 => 6 ≈ 4+2
- n=8 => 10 ≈ 8+2
- Pattern: **n  + constant**
- Drop lower order terms and constants: **O(n)** ✅
- **O(n) + O(log n) (due to call stack) ==> O(n)** ✅

Here **n + small overhead**: This constant doesn't scale with n, it stays small. So it remains **O(n)**, not O(2n) → O(n).

At small n, constants can make (O(n)) appear larger than (O(n^2)).
As n grows, the **power of n dominates** constants.
So (O(n)) stays linear, (O(n^2)) eventually overtakes—it grows quadratically.

Because merge sort's call stack is always log(n), that's the main reason the array-created space stays close to O(n).
In quick sort's worst case, the call stack is O(n), and that's the main reason the array-created space close to O(n²).
So the call stack doesn't only influence the function memory in the stack, but also directly impacts the total arrays created throughout recursion. so more call stack levels = more arrays allocated = more total space used.
## Standard Sorting Algorithms Comparison

### Standard Merge Sort
- **Time Complexity:** O(n log n) (always - consistent performance)
- **Space Complexity:** O(n) (requires extra temporary arrays)

### QuickSort
- **Time Complexity:**
  - **Average/Best Case:** O(n log n)
  - **Worst Case:** O(n²) (highly unlikely with good pivot selection)
- **Space Complexity:** O(log n) (due to recursion stack)

## Summary

**QuickSort:** O(n log n) time average, O(log n) space ✅

**True In-Place Merge Sort:** O(n log n) time + O(1) or O(log n) space ❌ **Does not exist**

### Best Possible Options:
- **Time: O(n log n) + Space: O(n)** → Standard merge sort
- **Time: O(n log n) average + Space: O(log n)** → QuickSort (recommended for in-place sorting)

 If you need the best performance regardless of space complexity, use Merge Sort. If you need in-place sorting with the best performance, then QuickSort with a partitioning algorithm is better.

### implement a stack using queue
push- o(1) but pop becomes o(n) if we implement stack using queue
Stack or queue using array → random access allowed.

Stack using queue or queue using stack → must restrict to the operations of the target structure only. random access is not allowed

push(x) → Time O(1), Space O(1)
pop() → Time O(n), Space O(1)
top() → Time O(n), Space O(1)
empty() → Time O(1), Space O(1)
Total storage = O(n) for n elements in the queue.

### implement a queue using stack
The two-stack approach works for a linear queue.
For a circular queue, you need front and rear pointers and modulo arithmetic.
That requires indexing/random access, which you cannot do with pure stacks.
Implementing a circular queue using only stacks is complex and highly inefficient.
Circular queues work well with arrays, because arrays support indexing and random access.

enqueue(x) → Time O(1),   Space O(1)
dequeue()  → Time Amortized O(1), Worst O(n), Space O(1)
peek()     → Time Amortized O(1), Worst O(n), Space O(1)
empty()    → Time O(1),   Space O(1)

Total storage = O(n) for n elements in the queue.

Amortized means the **average time per operation**, where occasional costly operations are balanced out by many cheap ones.

### min stack
we push current minimum to minStack again, when new value ≥ current minimum because this keeps both stack and minStack same length. so while popping we can directly pop both stacks without any extra check.

### Buy and Sell Stock
You are given an array where each element represents the price of a particular stock on that day.
Your task is to choose a day to buy and a later day to sell to maximize profit, or return 0 if prices only decrease.

### Search in Rotated Sorted Array - distinct elements

1. **Binary search with sorted array:** Check `target == mid`, if not matched, then use `target > mid` to eliminate one half since both halves are sorted.

2. **Binary search with rotated sorted array:** Check `target == mid`, if not matched, then identify which half is sorted using `array[start] <= array[mid]` (left sorted) or else (right sorted).

3. **Elimination logic:** Go to the sorted half and check if `first_element <= target <= last_element` - if true, eliminate the unsorted half; if false, eliminate the sorted half.

### Search in Rotated Sorted Array II 

1. **Same as Problem I:** Check `target == mid`, then identify which half is sorted using `array[start] <= array[mid]`, then check if target exists in sorted half's range.

2. **Handle duplicates edge case:** When `array[start] == array[mid] == array[end]`, we can't determine which half is sorted, so shrink both edges: `start++` and `end--` until this condition becomes false.

3. **Time complexity:** O(log n) best case, O(n) worst case when array is filled with duplicates (e.g., `[1,1,1,1,2,1,1]` - might need to shrink n/2 elements, and since we ignore constants, n/2 = O(n)).

### find the peak element
"Peak element" here doesn’t mean the maximum of whole array, it means any element that is greater than its neighbors.
find any one index where nums[i] > nums[i-1] and nums[i] > nums[i+1]
If an edge element is greater than its single neighbor, it is also considered a peak.

- finding peak
if nums[mid] is not peak then check-->

Increasing slope: If nums[mid] < nums[mid+1], we're on an increasing slope - peak must be on the right side, search right half. Example: [1,3,5,2] at mid=1 (value 3), since 3<5, search right, s= mid+1

Decreasing slope: If nums[mid] > nums[mid+1], we're on a decreasing slope - peak is on the left side (including mid), search left half. Example: [1,5,3,2] at mid=1 (value 5), since 5>3, search left, e=mid-1

### valid anagram

## Time Complexity - ✅
- Creating hashmap from string: O(n)
- Matching with second string: O(n) 
- Searching in hashmap: O(1)
- **Total: O(2n) = O(n)** ✅

## Space Complexity -✅

**If string allows only 26 English characters:**
- **O(1)** - Even with 10 million character string, you'll always have maximum 26 keys
- Space doesn't increase when input increases, it's always within 26 keys bound

**If string allows all Unicode characters:**
- **O(n)** - With input number, keys we're storing also get increased (worst case: all unique characters)

### lower bound,  upper bound
Lower bound - array[mid] >= target or target <= array[mid]
Upper bound - array[mid] > target or target < array[mid]

### how lower bound solution works in - "Search Insert Position" Q?

Lower bound means: return the first index where arr[i] >= target.

If arr[i] === target, you get the exact index of the target.
If arr[i] > target, you get 1st the index where the target can be inserted.

- In lower bound, the ans variable either gets the index which matches the target, or the first index which is bigger than the target. That is why it works.
basically whichever index is the 1st greater than target, that is index where we insert the element,
now it can be 1st greater index or index where element equal to target.

## Floor/Ceil in Sorted Array
Floor: The largest element ≤ target
Ceil: The smallest element ≥ target

**Question:** How does binary search give us floor and ceil when target does not exist?

**Answer:** When target doesn't exist, binary search keeps dividing the search space until s>e. During this process: when `target > array[mid]`, we move right and `array[mid]` becomes our floor candidate (largest value smaller than target); when `target < array[mid]`, we move left and `array[mid]` becomes our ceil candidate (smallest value larger than target). 
When binary search ends (s>e), s always points to the smallest number greater than target (ceil) and e always points to the largest number smaller than target (floor).

**Binary Search Termination:**
In binary search, when target is not found and search ends with s>e, s always points to the element which is the first number greater than target, and e points to the last number smaller than target.

**Lower and Upper Bound:** For lower bound, if we modify the search condition to `if(target <= array[mid])` and return `s` - this gives first occurrence if target exists, or first greater element if not. For upper bound, use `if(target < array[mid])` and return `s` - this gives first element which is greater than target.