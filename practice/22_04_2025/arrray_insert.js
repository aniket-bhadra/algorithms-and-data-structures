const button = document.querySelector(".btn");

let data = [22, 33, 44, 55, 66];
console.log(data);

button.addEventListener("click", (e) => {
  let index = document.getElementById("index").value;
  let newElement = document.getElementById("newElement").value;
  newElement = parseInt(newElement);
  index = parseInt(index);
  if (index > data.length - 1) {
    data[index] = newElement;
    console.log(data);
    return;
  }
  for (let i = data.length - 1; i >= 0; i--) {
    if (i >= index) {
      data[i + 1] = data[i];
      if (i === index) {
        data[i] = newElement;
      }
    }
  }
  console.log(data);
});

// const newElement = 888;
// const newIndex = 5;
// if (newIndex > data.length - 1) {
//   data[newIndex] = newElement;
// }

// for (let i = data.length - 1; i >= 0; i--) {
//   console.log(i);
//   if (i >= newIndex) {
//     console.log(i);
//     data[i + 1] = data[i];
//     if (i === newIndex) {
//       data[i] = newElement;
//     }
//   }
// }
// console.log(data);
