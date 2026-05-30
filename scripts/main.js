const listItems = document.querySelectorAll("li");

function toggleDone(e) {
  if (!e.target.className) {
    e.target.className = "done";
  } else {
    e.target.className = "";
  }
}

listItems.forEach((item) => {
  item.addEventListener("click", toggleDone);
});

const myImage = document.querySelector("img");

myImage.addEventListener("click", () => {
  const mySrc = myImage.getAttribute("src");
  if (mySrc === "images/skater.png") {
    myImage.setAttribute("src", "images/skateboard.png");
  } else {
    myImage.setAttribute("src", "images/skater.png");
  }
});

let myButton = document.querySelector("button");
let myHeading = document.querySelector("h1");

function setUsername() {
  const myName = prompt("please enter your name");
  if (!myName) {
    setUsername();
  } else {
    localStorage.setItem("name", myName);
    myHeading.textContent = `Skating is Lifestyle, ${myName}`;
  }
  localStorage.setItem("name", myName);
  myHeading.textContent = `skating is lifestyle, ${myName}`;
}
if (!localStorage.getItem("name")) {
  setUsername();
} else {
  const storedName = localStorage.getItem("name");
  myHeading.textContent = `skating is lifestyle, ${storedName}`;
}
myButton.addEventListener("click", () => {
  setUsername();
});
