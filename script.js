const mainContent = document.getElementById("main-content");
const addBookBtn = document.getElementById("addbook-btn");
const dialogBox = document.getElementById("inputdialog");
const dialogCloseBtn = document.getElementById("close");
const cancelBtn = document.getElementById("cancel-btn");
const submitBtn = document.getElementById("submit-btn");
const bookForm = document.getElementById("form");

const myLibrary = [];

// BOOK OBJECTS CONSTRUCTOR FUNCTION
function Book(title, author, pages, isRead){
    if(!new.target){
        throw Error ("you have to use the 'new' operator to call the construtor");
    };

    // THIS GIVES A UNIQUE ID FOR EACH BOOKS UPON CREATION USING THE CONSTRUCTOR FUNCTION BOOK
    this.id = crypto.randomUUID();

    this.title = title;
    this.author = author;
    this.pages = Number(pages);
    this.isRead = Boolean(isRead);
};

Book.prototype.toggleRead = function(){
    this.isRead = !this.isRead;
};

function addBookToLibrary(title, author, pages, isRead){
    const newBook = new Book(title, author, pages, isRead);
    myLibrary.push(newBook);
    renderLibrary();
};

function removeBookFromLibrary(bookId){
    const index = myLibrary.findIndex((book) => book.id === bookId);
    if (index !== -1){
        // REMOVE THE BOOK AT THIS  INDEX AND RETURN THE REST OF THE BOOKS
        myLibrary.splice(index, 1);
        renderLibrary();
    }
};

function createBookCard(book){
    const card = document.createElement("article");
    card.className = "book-card";
    card.dataset.id = book.id;

    const bookInfoContainer = document.createElement("div");

    const title = document.createElement("h3");
    title.className = "book-title";
    title.textContent = book.title;

    const author = document.createElement("p");
    author.className = "book-meta";
    author.textContent = `Author: ${book.author}`;
    
    const pages = document.createElement("p");
    pages.className = "book-meta";
    pages.textContent = `Pages: ${book.pages}`;

    const statusBadge = document.createElement("p");
    statusBadge.className = `status-badge ${book.isRead ? "read" : "unread"}`;
    statusBadge.textContent = book.isRead ? "Read" : "Not read yet";

    bookInfoContainer.append(title, author, pages, statusBadge);

    const actionBtnsContainer = document.createElement("div");
    actionBtnsContainer.className = "action-cards";

    const toggleBtn = document.createElement("button");
    toggleBtn.type = "button";
    toggleBtn.className = "toggle-read-btn";
    toggleBtn.textContent = book.isRead ? "Mark Unread" : "Mark Read";

    const removeBtn = document.createElement("button");
    removeBtn.type = "button";
    removeBtn.className = "remove-btn";
    removeBtn.textContent = "Remove";

    actionBtnsContainer.append(toggleBtn, removeBtn);
    card.append(bookInfoContainer, actionBtnsContainer);

    return card;
};

function renderLibrary() {
    mainContent.replaceChildren();

    if(myLibrary.length === 0){
        const msg = document.createElement("p");
        msg.textContent = "Your library is empty. click \"+ New Book\" to add a your first book. ";
        msg.className = "empty-msg";
        mainContent.appendChild(msg);
        return;
    }

    const fragment = document.createDocumentFragment();
    myLibrary.forEach((book) => {
        fragment.appendChild(createBookCard(book));
    });

    mainContent.appendChild(fragment);
};

addBookBtn.addEventListener("click", ()=>{
    bookForm.reset();
    dialogBox.showModal();
});

dialogCloseBtn.addEventListener("click", ()=>{
    dialogBox.close();
});

cancelBtn.addEventListener("click", ()=>{
    dialogBox.close();
});

bookForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const title = document.getElementById("title").value;
    const author = document.getElementById("author").value;
    const pages = document.getElementById("pages").value;
    const isRead = document.getElementById("is-read").checked;

    if (!title || !author || Number(pages) < 1) return;

    addBookToLibrary(title, author, pages, isRead);
    dialogBox.close();
    bookForm.reset();
});

mainContent.addEventListener("click", (event) => {
    const card = event.target.closest(".book-card");
    if (!card) return;

    const bookId = card.dataset.id;
    const book = myLibrary.find((item) => item.id === bookId);
    if (!book) return;

    if (event.target.classList.contains("toggle-read-btn")){
        book.toggleRead();
        renderLibrary();
    } else if (event.target.classList.contains("remove-btn")){
        removeBookFromLibrary(bookId);
    };
});

addBookToLibrary("Clean Code", "Robert C. Martin", 464, true);
addBookToLibrary("The Pragmatic Programmer", "Andrew Hunt & David Thomas", 352, false);