/* ****************** Task 1 ******************** */

var name = "Tayler";
var age = 25;
const isStudent = true;
let parking = null;
let major;
var person = {
  name: "John",
  age: 26,
};

document.getElementById("variables").innerHTML =
  "Name: " +
  name +
  " (" +
  typeof name +
  ")" +
  "<br>" +
  "Age: " +
  age +
  " (" +
  typeof age +
  ")" +
  "<br>" +
  "Is Student: " +
  isStudent +
  " (" +
  typeof isStudent +
  ")" +
  "<br>" +
  "Parking: " +
  parking +
  " (" +
  typeof parking +
  ")" +
  "<br>" +
  "Degree major: " +
  major +
  " (" +
  typeof major +
  ")" +
  "<br>" +
  "Objects Name: " +
  person.name +
  " (" +
  typeof person.name +
  ") " +
  " Age: " +
  person.age +
  " (" +
  typeof person.age +
  ") ";

/* ****************** Task 2 ******************** */

var nameEntry = prompt("Enter your name: ");
var favColour = prompt("Enter your favourite colour: ");

alert("Hello" + nameEntry + " Your favourite colour is: " + favColour);

let changeText = document.getElementById("greeting");
changeText.innerHTML =
  "Hello " + nameEntry + " Your favourite colour is: " + favColour;
changeText.style.color = favColour;

/* ****************** Task 3 ******************** */

function sumNumber() {
  let num1 = parseFloat(document.getElementById("number1").value);
  let num2 = parseFloat(document.getElementById("number2").value);

  let sum = num1 + num2;

  document.getElementById("sumResult").innerHTML = "Sum result is: " + sum;
}

/* ****************** Task 4 ******************** */

function changeContent() {
  let changeTextColour = document.getElementById("mainHeading");
  changeTextColour.innerHTML = "This is Task 4!";
  changeTextColour.style.color = "blue";

  let paraText = document.getElementsByClassName("info");
  for (let i = 0; i < paraText.length; i++) {
    paraText[i].style.backgroundColor = "yellow";
  }

  let paragraph = document.getElementsByClassName("info")[0];
  paragraph.innerHTML =
    paragraph.innerHTML + "<br></br> An appended paragraph using innerHTML!";
}

/* ****************** Task 5 ******************** */

var student = {
  name: "Jensen",
  age: 26,
  course: "Web Site Design & Development",
};

function displayInfo() {
  document.getElementById("studentInfo").innerHTML =
    "<b>Student Object</b><br></br>Name: " +
    student.name +
    "<br></br>Age: " +
    student.age +
    "<br></br>Course: " +
    student.course;
}

displayInfo();

/* ****************** Task 6 ******************** */

function displayDate() {
  var currentDay = new Date();
  var dateStr = currentDay.toLocaleDateString();
  var timeStr = currentDay.toLocaleTimeString();

  document.getElementById("datetime").innerHTML =
    "Current locale date is: " +
    dateStr +
    "<br></br>Current locale time is: " +
    timeStr;
}

displayDate();
setInterval("displayDate()", 1000);

function displayRandom() {
  let randNumber = Math.floor(Math.random() * 100) + 1;
  let squareRoot = Math.sqrt(randNumber);
  let roundedVal = Math.round(randNumber);

  document.getElementById("mathResults").innerHTML =
    "Random number is: " +
    randNumber +
    "<br></br>Square root is: " +
    squareRoot +
    "<br></br>Rounded to: " +
    roundedVal;
}

displayRandom();

/* ****************** Task 7 ******************** */

function timeoutAlert() {
  alert("Thanks for visiting this page!");
}

setTimeout("timeoutAlert()", 5000);
