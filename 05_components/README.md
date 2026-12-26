# 05. Components

A component is a reusable function that returns JSX. Its name starts with a capital letter.

## Making a Card
```jsx
const Card = () => {
  const user = "Sonu"
  const age = 89
  return (
    <div className="card">
      <h1>Hi guys I am {user}</h1>
      <h2>and I am {age} years old</h2>
    </div>
  )
}

export default Card
```

## Using variables in JSX
Write the variable inside curly braces: `{user}`, `{age}`.

## Reusing components
`App.jsx` imports `Navbar` and `Card`, then uses them multiple times:

```jsx
<>
  <Navbar/>
  <Navbar/>
  <Card />
  <Card />
  <Card />
  <Card />
</>
```
