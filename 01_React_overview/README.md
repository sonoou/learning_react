# 01. React Overview

## What is ReactJS?
ReactJS is a JavaScript **library** used to build UI (frontend). It was made by Meta (Facebook) and created by Jordan Walke.

## Why was ReactJS created?
Suppose Facebook shows 3 unread messages and a new one arrives. The count should become 4 without reloading the whole website. Plain JavaScript can do this, but you have to update every part of the screen yourself, which gets hard in big apps. React updates the UI automatically when the data changes.

## JavaScript prerequisites
- **Basics:** variables, loops, conditionals, data types
- **Functions:** arrow functions, return statement
- **Arrays:** methods such as `map`, `filter`, `reduce`, `forEach`, and destructuring
- **Objects:** how to use them, object literals
- **ES6:** `let`, `const`, arrow functions
- **Asynchronous JS:** promises, Fetch API, `async` / `await`

## Library vs Framework
| Library | Framework |
|---|---|
| Adds a specific feature | Provides a complete structure |
| You have more control | You have less control |
| GSAP (animation), Lenis (smooth scrolling), React (UI) | Next.js, Angular |

## Code
`index.html` has a heading written in HTML. `script.js` creates another one with JavaScript:

```js
var h1 = document.createElement("h1")
h1.innerHTML = 'Hello from JS'
document.body.appendChild(h1)
```
