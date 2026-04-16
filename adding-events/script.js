/*
Objective
In this exercise, you will practice attaching events to elements using JavaScript. You will also explore the differences between addEventListener and onEvent properties.

Instructions
1. HTML Structure:
    Use the provided HTML structure which includes three buttons and an empty ul element.
2. JavaScript Tasks:
    Attach an event to the first button to create a new li in the ul with a random task from the provided array.
        Make sure you scroll to the last task so the last one is always visible!
    Attach an event to the second button to display an alert with a custom message.
    Attach an event to the third button to output a custom message to the console.
*/

// Array of 10 random tasks as strings
const tasks = [
  'Complete the project',
  'Attend the meeting',
  'Write a report',
  'Review the code',
  'Fix the bugs',
  'Update the documentation',
  'Plan the next sprint',
  'Conduct user testing',
  'Optimize the performance',
  'Design',
];
const addItemBtn = document.getElementById("add-item-btn")
addItemBtn.addEventListener("click", addTaskItem)
// i could also just use: addItemBtn.onclick = addTaskItem
const alertBtn = document.getElementById("alert-btn")
alertBtn.addEventListener("click",() => alert(`To do: ${getRandomTask()}`))
//here the short form doesn't work

const consoleBtn = document.getElementById("console-btn")
consoleBtn.addEventListener("click",() => console.log(`To do: ${getRandomTask()}`) )

function addTaskItem() {
    const itemList = document.getElementById("item-list")
    /** @type {HTMLElement} */
    const taskItem = document.createElement("li")
    taskItem.textContent = getRandomTask()
    itemList.appendChild(taskItem)
    itemList.scrollTop = itemList.scrollHeight
}

function getRandomTask() {
    // const rand = Math.random()*tasks.length
    // const roundedRand = Math.floor(rand)
    // return tasks[roundedRand]
    return tasks[Math.floor(Math.random()*tasks.length)]
}