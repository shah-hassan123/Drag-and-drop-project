var list = document.querySelectorAll(".list");
var Left = document.querySelector(".Left");
var Right = document.querySelector(".Right");

for (listItem of list) {
  listItem.addEventListener("dragstart", (e) => {
     selected = e.target;

    Right.addEventListener("dragover", (e) => {
      e.preventDefault();
    });

    Right.addEventListener("drop", (e) => {
      Right.appendChild(selected);
    });

    Left.addEventListener("dragover", (e) => {
      e.preventDefault();
    });

    Left.addEventListener("drop", (e) => {
      Left.appendChild(selected);
    });
  });
}

