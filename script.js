const mainContent = document.getElementById("main-content");
const addBookBtn = document.getElementById("addbook-btn");
const dialogBox = document.getElementById("inputdialog");
const dialogCloseBtn = document.getElementById("close");
const formCancelBtn = document.getElementById("cancel");
const submitBtn = document.getElementById("submit-btn");
const form = document.getElementById("form");
const checkBox = document.querySelector("input[type='checkbox']");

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

const copyOfMyLibrary = [...myLibrary];

function Book(title, author, pages, status){
    this.title = title;
    this.author = author;
    this.pages = pages;
    this.status = status;
}

function addBookToLibrary(){
    const formData = new FormData(form);
    const title = formData.get("title");
    const author = formData.get("author");
    const pages = formData.get("pages");
    let status;
    if (checkBox.checked){
        status = "Read";
    } else {
        status = "Not read yet"
    }

    const book = new Book(title, author, pages, status);
    myLibrary.push(book);
    copyOfMyLibrary.length = 0;
    copyOfMyLibrary.push(book);
    displayBook();
}

function displayBook(){
    for (let book of copyOfMyLibrary){
        book.id = crypto.randomUUID();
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
        
        if(book.status==="Read"){
           status.classList.add("read"); 
        } else {
            status.classList.add("unread");
        }

        container.appendChild(status);

        btnContainer.classList.add("btn-container");

        if(status.textContent === "Read"){
            readToggleBtn.textContent = "Mark Unread";
        } else {
            readToggleBtn.textContent = "Mark Read";
        };
        
        readToggleBtn.classList.add("read-toggle-btn");
        btnContainer.appendChild(readToggleBtn);

        removeBtn.textContent = "Remove";
        removeBtn.classList.add("remove-btn");
        removeBtn.id = book.id;
        btnContainer.appendChild(removeBtn);   

        container.appendChild(btnContainer);

        mainContent.appendChild(container);
    }
};

displayBook();

addBookBtn.addEventListener("click", (event)=>{
    dialogBox.showModal();
});

dialogBox.addEventListener("close", ()=>{
    form.reset();
});

dialogCloseBtn.addEventListener("click", ()=>{
    dialogBox.close();
})

submitBtn.addEventListener("click", (event)=>{
    event.preventDefault();
    addBookToLibrary();
    dialogBox.close();
})

mainContent.addEventListener("click", removeCard);

function removeCard(event){
    const btn = event.target.closest(".remove-btn");
    if(!btn) return;
    const card = btn.closest(".card");
    mainContent.removeChild(card);
};

mainContent.addEventListener("click", statusToggle);

function statusToggle(event){
    const statusBtn = event.target.closest(".read-toggle-btn");
    if(!statusBtn) return;
    const card = statusBtn.closest(".card");
    const status = card.querySelector(".status-badge");

    if(status.textContent === "Read"){
        status.textContent = "Not read yet";
        statusBtn.textContent = "Mark Read";
        status.classList.toggle("read");
        status.classList.add("unread");
    } else {
        status.textContent = "Read";
        statusBtn.textContent = "Mark Unread"
        status.classList.toggle("unread");
        status.classList.add("read");
    };
};