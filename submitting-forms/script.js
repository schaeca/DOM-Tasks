/*
Objective

In this exercise, you will create a simple contact form and use JavaScript to handle the form submission, validate the fields, and display the submitted data.

Instructions:

Add an event listener to handle form submission.
Validate that all fields are not empty.
    If validation passes, output the form data to the console and display it in the p element as a list (ul)
    If not output an error message in the p element, style it as an error. Maybe something red and flashy?
    Make sure to toggle the error and success styles!
    Clear the form fields

Put required inside one of the inputs and see how that behaves
*/

// const submitBtn = document.querySelector("button")
const contactForm = document.getElementById("contact-form")
const outputP = document.getElementById("output")

contactForm.addEventListener("submit", validate)
//}

function validate(e) {
    e.preventDefault()
    if (!e.target.elements.name.value || !e.target.elements.email.value || !e.target.elements.message.value){
        errorMessage()
    } else {
        const outputList = document.createElement("ul")
        outputP.appendChild(outputList)
        outputP.style.backgroundColor="green"
        const userInput = []
        userInput.push(e.target.elements.name.value)
        userInput.push(e.target.elements.email.value)
        userInput.push(e.target.elements.message.value)
        console.log(userInput);
        userInput.forEach((i)=>{
            const outputItem = document.createElement("li")
            outputItem.textContent = i
            outputList.appendChild(outputItem)
        })
        
    }
    contactForm.reset()
}

function errorMessage() {
    outputP.style.backgroundColor="red"
    outputP.style.color="white"
    outputP.textContent="Please fill all the fields"
}

