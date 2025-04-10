// function search(array1,target,s,e){
//   if(s>e) return-1;
//   if(array1[s]===target) return s;
//   if(array1[e]===target) return e;
//   return search(array1,target,s+1,e-1)
// }
const array=[77,88,99,66,55]
const target=66;
// console.log(search(array,target,0,array.length-1))
function search(array1,target,s,e){
    const m= s + ((e-s)>>1);
    if(s>e) return -1;
    if(array1[m]===target){
      return m;
    }
    if(target>array1[m]){
      return search(array1,target,m+1,e)
    }
    if(target<array1[m]){
      return search(array1,target,s,m-1)
    }
}
console.log(search(array,target,0,array.length-1))