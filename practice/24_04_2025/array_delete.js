data = [30, 45, 65, 75, 85, 95, 105];
// const deletedIndex = 0;
// for (let i = deletedIndex; i <= data.length - 1; i++) {
//   console.log(i);
//   data[i] = data[i+1];
// }
// data.length= data.length-1
// console.log(data);
console.log(data);
const button = document.getElementById("button");
button.addEventListener("click", (e) => {
  let deletedIndex = document.getElementById("position").value;
  deletedIndex = parseInt(deletedIndex);
  for (let i = deletedIndex; i <= data.length - 1; i++) {
    data[i] = data[i + 1];
  }
  data.length = data.length - 1;
  console.log(data);
});
