# 04. What is Vite?

Vite is a build tool used to create and run a React project with very little setup.

`create-react-app` is deprecated. React now recommends a framework, or a build tool such as Vite.

## Create and run a project
```bash
npm create vite@latest   # enter project name, choose React and JavaScript
cd project-name
npm install              # or: npm i
npm run dev
```
Open the localhost link shown in the terminal.

## Flow
`index.html` loads `main.jsx`, and `main.jsx` imports `App.jsx`.

## Fragments
A component returns a single parent element, which can hold any number of elements. If you don't want an extra `div`, use a Fragment:

```jsx
<>
  <h1>Hello</h1>
  <h2>Hello</h2>
</>
```

## File structure
| File / Folder | Purpose |
|---|---|
| `node_modules` | Installed dependencies and libraries |
| `public` | Static files served as they are (images, videos, fonts) |
| `src` | Source code: `App.jsx`, `main.jsx`, `index.css`, assets |
| `eslint.config.js` | Coding rules |
| `.gitignore` | Files that should not be pushed to GitHub |
| `index.html` | Main HTML file, loads `main.jsx` |
