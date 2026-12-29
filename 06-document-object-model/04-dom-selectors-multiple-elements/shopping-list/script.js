// querySelectorAll()

const listItems = document.querySelectorAll(".item");
console.log(listItems[1].innerText);

// listItems.forEach((item, index) => {
//   item.style.color = "red";

//   if (index === 1) {
//     item.remove();
//   }

//   if (index === 0) {
//     item.innerText = "Oranges";
//   }
// });

const listItems2 = document.getElementsByClassName("item");
console.log(listItems2[2].innerText);

const listItemsArray = Array.from(listItems2);

listItemsArray.forEach((element) => {
  console.log(element.innerText);
});
