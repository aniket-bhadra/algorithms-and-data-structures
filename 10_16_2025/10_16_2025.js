// var removeElement = function (nums, val) {
//   let k = 0;

//   for (let i = 0; i < nums.length; i++) {
//     if (nums[i] !== val) {
//       nums[k] = nums[i];
//       k++;
//     }
//   }
//   return k;
// };

// console.log(removeElement([3, 2, 2, 3], 3));



// // p2

// var removeElement = function (nums, val) {
//   let k = 0;

//   for (let i = 0; i < nums.length; i++) {
//     if (nums[i] !== val) {
//       nums[k] = nums[i];
//       k++;
//     }
//   }
//   return k;
// };

// console.log(removeElement([0,1,2,2,3,0,4,2], 3));


// var majorityElement = function(nums) {
//   let count = 0, candidate = null;
  
//   for (let num of nums) {
//     if (count === 0) candidate = num;
//     count += (num === candidate) ? 1 : -1
//   }
  
//   return candidate;
// };



var merge = function(intervals) {
  if (intervals.length <= 1) return intervals;

    intervals.sort((a, b) => a[0] - b[0]);
    const merged = [intervals[0]];
  
  for (let i = 1; i < intervals.length; i++) {
    const last = merged[merged.length - 1];
    const current = intervals[i];
    if (current[0] <= last[1]) last[1] = Math.max(last[1],  current[1]);
   
    else merged.push(current);
  }
  return merged;
};