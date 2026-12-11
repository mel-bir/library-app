# Mini Library

A clean, responsive personal book-tracking web application built with vanilla HTML, CSS, and JavaScript as part of [The Odin Project](https://www.theodinproject.com/) Full Stack JavaScript curriculum.

## Live Demo

- [View Live Demo](https://mel-bir.github.io/library-app/)

## Features

- **Add Books via Modal Form:** Open a native HTML `<dialog>` modal to add books with title, author, page count, and read status.
- **Toggle Read Status:** Switch individual books between **Read** and **Not read yet** directly from each card.
- **Remove Books:** Delete books from the collection using event-delegated card controls.
- **Responsive Card Grid:** Automatically adapts across desktop, tablet, and mobile screen sizes using CSS Grid and custom CSS properties.

## Built With

- **HTML5:** Semantic structure and native `<dialog>` modal element.
- **CSS3:** CSS Custom Properties (variables), CSS Grid, and Flexbox.
- **Vanilla JavaScript (ES6+):** Object constructors, prototypes, array state management, `FormData`, and DOM manipulation with event delegation.

## What I Practiced & Learned

- Creating reusable data objects using JavaScript object constructors and prototype methods.
- Managing application state in an array and dynamically rendering DOM elements to match.
- Handling form submissions cleanly using `<dialog>` and the `FormData` API.
- Using event delegation on a parent container to handle dynamic button clicks efficiently.

## 🚀 Getting Started

1. **Clone the repository**
   ```bash
    git clone [https://github.com/mel-bir/library-app.git](https://github.com/mel-bir/library-app.git)

## Project Structure

---

```text
library/
├── index.html   # Page layout and add-book modal form
├── style.css    # Theme variables, responsive grid, and card/modal styling
└── script.js    # Book constructor, state logic, and DOM rendering