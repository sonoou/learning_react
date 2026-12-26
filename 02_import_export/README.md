# 02. Import & Export

## Default export
Only one per file. It can be imported with any name.

```js
// app.js
var a = 20;
export default a;

// script.js
import chacha from './app.js'
```

## Named export
It is imported inside `{ }` using the same name (it can be renamed with `as`).

```js
// app.js
export var name = "Sarthak";

// script.js
import {name} from './app.js'
```

## Note
To use `import` / `export` in the browser, add `type="module"` to the script tag:

```html
<script type="module" src="script.js"></script>
```
