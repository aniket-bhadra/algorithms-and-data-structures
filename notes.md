## Measure Performance of an algo

### Ways

- Absolute Execution Time
  Con: Results vary based on hardware and software.
- Number of Instructions Executed
  Con: Different instructions take different amounts of time, making it hard to measure.
- Memory Usage in Bytes
  Con: Results vary based on system architecture. (The amount of memory used can change depending on the type of computer or system.)
- Using Input Size to Measure Performance
  Scalability: Shows how performance changes with input size.Shows how algorithms handle more data.
  Machine Independence: Gives consistent results on any hardware/software.
  Comparison: Allows fair comparison of different algorithms.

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

For this function:
- **Best-case (Ω(1))**: If the array is empty or the first element matches the target, the function completes in constant time.
- **Worst-case (O(1))**: Even in the worst case (when the first element does not match), the function still completes in constant time.

In this case, both the best-case and worst-case complexities are constant, so:
- **Ω(1)** and **O(1)** both apply, indicating constant time.

However, for more complex algorithms, the best-case and worst-case complexities can be different, necessitating the use of different notations to describe their performance accurately in various scenarios.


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

### Objects- Big-O

insert/remove an property - time complexity - O(1)
(no matter how manny properites exist in a object,it takes same amount of time to insert/remove a property)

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



