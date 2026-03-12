/* Create a faulty calculator using JavaScript

This faulty calculator does following: 
1. It takes two numbers as input from the user
2. It performs wrong operations as follow:

+ --> -
* --> +
- --> /
/ --> **

It performs wrong operation 10% of the items 

*/

let random = Math.random()

let a = Number(prompt("Enter first number"))
let b = Number(prompt("Enter second number"))
let c = prompt("Enter operation (+, -, *, /)")

if(random < 0.1){

    // Faulty calculation

    if(c == "+"){
        console.log(a - b)
    }

    else if(c == "*"){
        console.log(a + b)
    }

    else if(c == "-"){
        console.log(a / b)
    }

    else if(c == "/"){
        console.log(a ** b)
    }

}

else{

    // Correct calculation

    console.log(eval(a + c + b))

}
