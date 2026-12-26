# 03. Real DOM vs Virtual DOM

## Real DOM
The tree-like structure the browser creates from HTML. It can be changed without reloading the page, but managing many changes by hand is difficult and can be slow.

## Virtual DOM
A lightweight JavaScript representation of the UI that React keeps in memory. When something changes:
1. React creates a new Virtual DOM.
2. It compares it with the previous Virtual DOM.
3. It updates only the changed parts in the Real DOM.

## JSX
JSX means **JavaScript XML**. It lets you write HTML-like syntax inside JavaScript.

```js
// Without JSX
var h1 = document.createElement('h1');
h1.innerHTML = 'This is raw javascript element';

// With JSX
var h2 = <h1>This is JSX element</h1>
```

## Function call vs component

```jsx
function Hero(){
    console.log('Hello guys');
}

Hero()      // normal function call
<Hero />    // React renders Hero as a component
```

Both are valid, but they are not the same. A component should return JSX or `null`.
