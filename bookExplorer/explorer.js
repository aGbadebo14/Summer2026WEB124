function Book(title, author, pages) {
    this.title = title;
    this.author = author;
    this.pages = pages; 
}

let books = [];

books.push(new Book(
    "Harry Potter and the Sorcerer's Stone",
    "J.K Rowling",
    309
));
books.push(new Book(
    "Percy Jackson: The Lightning Thief",
    "Rick Riordan",
    416
));
books.push(new Book(
    "Can't Hurt Me: Master Your Mind and Defy the Odds",
    "David Goggins",
    366
));
books.push(new Book(
    "Rich Dad Poor Dad",
    "Robert Kiyosaki",
    336
));
books.push(new Book(
    "The Red Pyramid",
    "Rick Riordan",
    516
));

for (let book of books) {
    console.log(book.title);
    console.log(book.author);
    console.log(book.pages);
}

console.log(document);
console.log(document.body);
console.log(document.body.firstElementChild);
console.log(document.body.children);

let bookList = document.querySelector("ul");
console.log(bookList);
console.log(bookList.firstElementChild);
console.log(bookList.firstElementChild.parentElement);
console.log(bookList.firstElementChild.nextElementSibling);

console.log(bookList.firstElementChild.textContent);
console.log(bookList.firstElementChild.nodeType);

console.log(document.body.firstElementChild.className);

//1. The DOM Tree is like the family tree of a web page's structure in an HTML document.

//2. A node represents an individual object within an HTML document.

//3. In the DOM hierachy a parent node is a higher-level node that has one or more chid nodes. 
// A child node is directly under the parent node in the tree

//4. A sibling node is a node that shares the same parent with another node in the DOM tree. 
