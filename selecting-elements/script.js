/*
Objective
In this exercise, you will practice using the DOM API to interact with a simple HTML page. You'll select elements, log them to the console, modify their styles, and add content dynamically.

All the instructions are supposed to be implemented from within the JavaScript file, yes you could do it from the CSS one but where's the fun in that?

Instructions
1. Select Elements and Log to Console:
    Select the h1 element inside the .hero-content div and log it to the console.
    Select all the a elements inside the .nav-list and log them to the console.
    Select the .btn element and log it to the console.
2. Modify Styles:
    Change the background color of the .header element to #b5651d.
    Change the font size of the h1 element inside the .hero-content div to 3rem.
    Change the text color of all a elements inside the .nav-list to #faf0e6.
3. Add Content:
    Select the .hero-content div and add a new p element with the text "Open daily from 7 AM to 9 PM." inside it.
*/

//1 
//h1 element inside the .hero-content div
const heroHeading = document.querySelector(".hero-content h1")
console.log(heroHeading);

// const heroContent = document.querySelector(".hero-content")
// console.log(heroContent);
// const h1 = heroContent.firstElementChild
// console.log(h1);

// const heading1 = document.getElementsByTagName("h1")
// console.log(heading1)

//all the a elements inside the .nav-list
const navListItems = document.querySelectorAll(".nav-list a")
console.log(navListItems);


//the .btn element
const btn = document.getElementsByClassName("btn")
console.log(btn);

const button = document.querySelector(".btn") 
console.log(button);


//2
//Change the background color of the .header element to #b5651d.
const header = document.querySelector(".header");
header.style.backgroundColor = "#b5651d" //funktioniert nur, wenn es querySelector ist, querySelectorAll returned eine NodeList, auf die kein style angewendet werden kann 

//warum funktioniert getElementsByClassName nicht? Weil es mehrere Elemente returned? 
// const header2 = document.getElementsByClassName("header");
// console.log(header2)

//Change the font size of the h1 element inside the .hero-content div to 3rem.
heroHeading.style.fontSize = "3rem"

//Change the text color of all a elements inside the .nav-list to #faf0e6.
navListItems.forEach(link => {
    link.style.color = "#faf0e6"
});

//3
// Select the .hero-content div and add a new p element with the text "Open daily from 7 AM to 9 PM." inside it.
const heroContent = document.querySelector(".hero-content")
console.log(heroContent);
const newP = document.createElement("p")
newP.textContent="Open daily from 7 AM to 9 PM."
heroContent.appendChild(newP)