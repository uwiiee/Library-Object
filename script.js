function Book(title, author, pages, read){
    this.title = title;
    this.author = author;
    this.pages = pages;
    this.read = read;
    
    this.info = function() {
         return `${this.title} by ${this.author}, ${this.pages} pages, ${this.read ? "read" : "not read yet"}`;
    };
}

const book1 = new Book(
    "The Hobbit",
    "J.R.R. Tolkein",
    295,
    true
);

console.log(book1.title);
console.log(Object.getPrototypeOf(book1));