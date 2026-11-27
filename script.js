//your code here!

const list = document.getElementById("infi-list");

let count = 0;

function addListItems(number) {
  for (let i = 0; i < number; i++) {
    count++;

    const li = document.createElement("li");
    li.textContent = `List Item ${count}`;

    list.appendChild(li);
  }
}


addListItems(10);

window.addEventListener("scroll", function () {
  if (
    window.innerHeight + window.scrollY >=
    document.documentElement.scrollHeight - 5
  ) {
    addListItems(2);
  }
});
