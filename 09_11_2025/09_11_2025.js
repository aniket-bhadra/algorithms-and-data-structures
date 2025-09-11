//top k element
// function topk(array, k) {
//   const map = {};
//   for (let i = 0; i < array.length; i++) {
//     if (map[array[i]] === undefined) {
//       map[array[i]] = 1;
//     } else {
//       map[array[i]]++;
//     }
//   }
//   console.log(map);
//   const buckets = new Array(array.length + 1).fill(null).map(() => []);
//   console.log(buckets);

//   for (key in map) {
//     buckets[map[key]].push(parseInt(key));
//   }
//   console.log(buckets);
//   const result = [];
//   for (let i = buckets.length - 1; i >= 0 && k > result.length; i--) {
//     if (buckets[i].length > 0) {
//       for (elem of buckets[i]) {
//         if (k > result.length) {
//           result.push(elem);
//         }
//       }
//     }
//   }
//   return result;
// }

// console.log(topk([1, 2, 1, 2, 1, 2, 3, 1, 3, 2], 2));

//reverse integer problem:7

// function reverse(n) {
//   const max = 2147483647,
//     min = -2147483648,
//     truncatedMax = (max / 10) | 0,
//     truncatedMin = (min / 10) | 0;
//   let rev = 0;
//   while (n !== 0) {
//     const lastDigit = n % 10;
//     n = (n / 10) | 0;
//     if (rev > truncatedMax || (rev === truncatedMax && lastDigit >= max % 10)) return 0;
//     if (rev < truncatedMin || (rev === truncatedMin && lastDigit <= min % 10)) return 0;
//     rev = rev * 10 + lastDigit;
//   }
//   return rev;
// }
// console.log(reverse(1234567891));
// console.log(reverse(-123456789));

//pow--recursive
// function pow(x, n, result = 1) {
//   if (n < 0) {
//     x = 1 / x;
//     n = -n;
//   }
//   if (n === 0) return result;
//   if (n % 2 !== 0) result = result * x;
//   x = x * x;
//   n = (n / 2) | 0;
//   return pow(x, n, result);
// }

// console.log(pow(2,-2.5))

//two sum
// function twoSum(array, target) {
//   const map = {};
//   for (let i = 0; i < array.length; i++) {
//     if (map[target - array[i]] !== undefined) {
//       return [map[target - array[i]], i];
//     }
//     map[array[i]] = i;
//   }
// }
// console.log(twoSum([4, 2, 1, 3, 5, 6, 8, 9], 12));

//return the most frequent number
// function mostFrequent(array) {
//   const map = {};
//   for (let i = 0; i < array.length; i++) {
//     if (map[array[i]] !== undefined) {
//       map[array[i]]++;
//     } else {
//       map[array[i]] = 1;
//     }
//   }
//   console.log(map);
//   let max = 0;
//   let value = 0;
//   for (key in map) {
//     if (map[key] > max) {
//       max = map[key];
//       value = +key;
//     }
//   }
//   return value;
// }

// console.log(mostFrequent([0, 1, 2, 25, 3, 4, 3, 3, 7, 86, 3]));

//count max frequency

// function countMax(array) {
//   const map = {};
//   for (let i = 0; i < array.length; i++) {
//     if (map[array[i]] !== undefined) {
//       map[array[i]]++;
//     } else {
//       map[array[i]] = 1;
//     }
//   }
//   console.log(map)
//   let max = 0;
//   for (key in map) {
//     max = map[key] > max ? map[key] : max;
//   }
//   let result = 0;
//   for (key in map) {
//     if (map[key] === max) {
//       result = result + map[key];
//     }
//   }
//   return result;
// }

// console.log(countMax([1,2,3,4,5]))
// console.log(countMax([1,2,2,3,1,4]))

//topK--p2
function topK(array, k) {
  const map = {};
  for (let i = 0; i < array.length; i++) {
    if (map[array[i]] === undefined) {
      map[array[i]] = 1;
    } else {
      map[array[i]]++;
    }
  }
  console.log(map);
  const buckets = new Array(array.length + 1).fill(null).map(() => []);
  console.log(buckets);
  for (key in map) {
    buckets[map[key]].push(parseInt(key));
  }
  console.log(buckets);
  const result = [];

  for (let i = buckets.length - 1; i >= 0 && result.length < k; i--) {
    if (buckets[i].length > 0) {
      for (elem of buckets[i]) {
        if (result.length < k) {
          result.push(elem);
        }
      }
    }
  }
  return result;
}

console.log(topK([1, 2, 1, 2, 1, 2, 3, 1, 3, 2, 5, 8, 5, 5, 2, 5, 5], 3));
