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



