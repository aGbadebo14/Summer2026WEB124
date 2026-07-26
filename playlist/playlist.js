let button = document.getElementById("updateButton");
let paragraph = document.querySelector("p");
let heading = document.querySelector("h1");
let div = document.querySelector("div");
let list = document.querySelector("ul");
let link = document.querySelector("a");

console.log(button);
console.log(paragraph);

button.addEventListener("click", function (){
    heading.textContent = "My Updated Playlist";
    paragraph.textContent = "Here is my Updated Playlist!";
    console.log("Button clicked!");
});

div.addEventListener("click", function (){
    console.log("Div clicked!");
});

list.addEventListener("click", function(event){
    console.log(event.target.textContent);
});

link.addEventListener("click", function (event){
    event.preventDefault();
    console.log("Link click prevented");
});

//Reflection

//1. the difference between the two is that getElementById()selects an element
//  by its id while querySelector() selects elements using things like classes, tags or its id.

//2. event bubbling is when an event triggered on a child elemtent moves up 
// through its parent elements.

//3. event delegation is when you add an event listener to a parent element and then 
// use event.target to locate the element clicked.

//4. you might use preventDefault() to stop the browsers default response, like a link opening a new page. 