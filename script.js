const mainContent = document.getElementById("main-content");
const addBookBtn = document.getElementById("addbook-btn");
const dialogBox = document.getElementById("inputdialog");
const dialogCloseBtn = document.getElementById("close");
const formCancelBtn = document.getElementById("cancel");
const submitBtn = document.getElementById("submit-btn");
const form = document.getElementById("form");

const myLibrary = [
    {
        title: "Clean Code",
        author: "Rober C. Martin",
        pages: 430,
        status: "Read",
    },

    {
        title: "The Pragmatic Programmer",
        author: "Andrew Hunt & David Thomas",
        pages: 586,
        status: "Not read yet",
    },
];

function Book(title, author, pages, status){
    this.title = title;
    this.author = author;
    this.pages = pages;
    this.status = status;
}

function addBookToLibrary(){
    //
}

function displayBook(){
    for (let book of myLibrary){
        let container = document.createElement("div");
        let title = document.createElement("h3");
        let author = document.createElement("p");
        let pages = document.createElement("p");
        let status = document.createElement("p"); 
        let readToggleBtn = document.createElement("button");
        let removeBtn = document.createElement("button");    
        let metaDataContainer = document.createElement("div");  
        let btnContainer = document.createElement("div");

        container.classList.add("card");

        title.textContent = `${book.title}`;
        title.classList.add("book-heading");
        container.appendChild(title);

        metaDataContainer.classList.add("book-metadata");

        author.textContent = `Author: ${book.author}`;
        metaDataContainer.appendChild(author);

        pages.textContent = `Pages: ${book.pages}`;
        metaDataContainer.appendChild(pages);

        container.appendChild(metaDataContainer);
        
        status.textContent = `${book.status}`;
        status.classList.add("status-badge");
        container.appendChild(status);

        btnContainer.classList.add("btn-container");

        readToggleBtn.textContent = "Mark Read";
        readToggleBtn.classList.add("read-toggle-btn");
        btnContainer.appendChild(readToggleBtn);

        removeBtn.textContent = "Remove";
        removeBtn.classList.add("remove-btn");
        btnContainer.appendChild(removeBtn);    

        container.appendChild(btnContainer);

        mainContent.appendChild(container);
    }
};

displayBook();

