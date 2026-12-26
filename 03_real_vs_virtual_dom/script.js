// without JSX, RAW JavaScript
var h1 = document.createElement('h1');
h1.innerHTML('This is raw javascript element');


// with JSX

var h1 = <h1>This is JSX element</h1>

// calling function in JSX

function Hero(){
    console.log('Hello guys');
}

Hero()
<Hero /> // both are right in JSX 