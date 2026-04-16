/*
Objective
In this exercise, you will use JavaScript to create a complete web page from scratch.

You'll dynamically generate all the HTML content and apply CSS styles using JavaScript's element.style property.

Instructions
1. Create the HTML Structure:
    Create a header element with a nav inside it.
    Inside the nav, create an a element with the class logo and the text "Coffee Shop".
    Create a ul element with the class nav-list. Inside the ul, create four li elements with the class nav-item, each containing an a element with text "Home", "Menu", "About", and "Contact".
2. Create the Hero Section:
    Create a section element with the class hero.
    Inside the hero, create a div with the class hero-content.
    Inside the div, create an h1 element with the text "Welcome to Our Coffee Shop".
    Add a p element with the text "Enjoy the best coffee in town."
    Add an a element with the class btn and the text "Explore Our Menu".
3. Create the Footer:
    Create a footer element with the class footer.
    Inside the footer, create a p element with the text "© 2024 Coffee Shop. All rights reserved.".
4. Apply CSS Styles Using JavaScript:
    Use JavaScript to apply the following CSS styles to the elements using element.style:
        .header: background-color: #fff, box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1), padding: 1rem 0.
        .nav: display: flex, justify-content: space-between, align-items: center, max-width: 1200px, margin: 0 auto, padding: 0 1rem.
        .logo: font-size: 1.5rem, font-weight: bold, color: #333, text-decoration: none.
        .nav-list: display: flex, list-style: none.
        .nav-item: margin-left: 1.5rem.
        .nav-item a: text-decoration: none, color: #333, font-weight: bold.
        .hero: height: 560px, background: url("https://images.pexels.com/photos/2907301/pexels-photo-2907301.jpeg?auto=compress&cs=tinysrgb&w=640&h=853&dpr=1") no-repeat center center/cover, color: #fff.
        .hero-content: max-width: 600px, height: 100%, display: flex, flex-direction: column, justify-content: space-around, align-items: center, text-align: center.
        .hero-content h1: font-size: 2.5rem, margin-bottom: 1rem.
        .hero-content p: font-size: 1.2rem, margin-bottom: 2rem.
        .btn: background-color: #333, color: #fff, padding: 0.75rem 1.5rem, text-decoration: none, border-radius: 5px, transition: background-color 0.3s ease.
        .btn:hover: background-color: #555. (tip: you can set a mouseover and a mouseout event for this)
        .footer: background-color: #333, color: #fff, text-align: center, padding: 1rem 0, margin-top: auto.
*/

//1
// const header2 = document.createElement("header")
// header2.className = "header"
// header2.textContent = "This is a document.createElement header"
// body.appendChild(header2)

const body = document.querySelector("body")
const newBodyHtml = `
        <header class="header">
            <nav>
                <a href="#" class="logo">Coffee Shop</a>
                <ul class="nav-list">
                    <li class ="nav-item"><a href="#">Home</a></li>
                    <li class ="nav-item"><a href="#">Menu</a></li>
                    <li class ="nav-item"><a href="#">About</a></li>
                    <li class ="nav-item"><a href="#">Contact</a></li>
                </ul>
            </nav>
        </header>
        <section class = "hero">
            <div class="hero-content">
                <h1>Welcome to Our Coffee Shop</h1>
                <p>Enjoy the best coffee in town.</p>
                <a class="btn">Explore our Menu</a>
            </div>
        </section>
        <footer class = "footer">
            <p>&copy; 2024 Coffee Shop. All rights reserved.</p>
        </footer>
    `
body.innerHTML += newBodyHtml

const header = document.querySelector("header")
header.style.backgroundColor = "#fff"
header.style.boxShadow = "0 2px 4px rgba(0, 0, 0, 0.1)"
header.style.padding = "1rem 0"

const nav = document.querySelector("nav")
console.log(nav);

nav.style.display = "flex"
nav.style.justifyContent ="space-between"
nav.style.alignItems = "center"
nav.style.maxWidth="1200px"
nav.style.margin="0 auto"
nav.style.padding= "0 1rem"

/** @type {HTMLAnchorElement} */
const logo = document.querySelector(".logo")
console.log(logo);
logo.style.fontSize = "1.5rem"
logo.style.fontWeight = "bold"
logo.style.color ="#333"
logo.style.textDecoration = "none"

/** @type {HTMLUListElement} */
const navList = document.querySelector(".nav-list")
navList.style.display = "flex"
navList.style.listStyle = "none"

/** @type {NodeListOf<HTMLLIElement>} */
const navItem = document.querySelectorAll(".nav-item")
navItem.forEach((i)=>{
    i.style.marginLeft = "1.5rem"
})

/** @type {HTMLElement} */
const hero = document.querySelector(".hero")
hero.style.height = "560px"
hero.style.background = 'url("https://images.pexels.com/photos/2907301/pexels-photo-2907301.jpeg?auto=compress&cs=tinysrgb&w=640&h=853&dpr=1") no-repeat center center/cover'
hero.style.display = "flex"
hero.style.color="#fff"

/** @type {HTMLDivElement} */
const heroContent = document.querySelector(".hero-content")
heroContent.style.maxWidth="600px"
heroContent.style.height="100%"
heroContent.style.display="flex"
heroContent.style.flexDirection = "column"
heroContent.style.justifyContent="space-around"
heroContent.style.alignItems="center"
heroContent.style.textAlign="center"

/** @type {HTMLHeadingElement} */
const heroContentH1 = document.querySelector(".hero-content h1")
heroContentH1.style.fontSize="2.5rem"
heroContentH1.style.marginBottom="2rem"

/** @type {HTMLParagraphElement} */
const heroContentP = document.querySelector(".hero-content p")
console.log(heroContentP);
heroContentP.style.fontSize = "1.2rem"
heroContentP.style.marginBottom="2rem"

/** @type {HTMLAnchorElement} */
const btn = document.querySelector(".btn")
btn.style.backgroundColor="#333"
btn.style.color="#fff"
btn.style.padding ="0.75rem 1.5rem"
btn.style.textDecoration="none"
btn.style.borderRadius = "5px"
btn.style.transition = "background-color 0.3s ease"

btn.addEventListener("mouseover", () => btn.style.backgroundColor="#555")
btn.addEventListener("mouseout", () => btn.style.backgroundColor="#333")

const footer = document.querySelector("footer")
footer.style.backgroundColor="#333"
footer.style.color="#fff"
footer.style.textAlign="center"
footer.style.padding="1rem 0"
footer.style.marginTop="auto"
