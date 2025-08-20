// When I searched about functions, I came to know about two terms 

/* A function Declaration (defining a function)
A Function call (call/executing a function)*/

// function is a reserved javascript keyword for creating a function
// Square is the name that we give to the function
// You can name a function anythig yhat you would like, but i should not use te reserved javascript keyword
// Parameters => Inside of the parentheses, parameters are values where we are sending to our function
// when calling it.  
//function square(number) {     // and here we have an opening curly brackets, it represents a start of the function block
   // return number * number; // Th 
//}
//const result = square(5);

//console.log(result);

// Function Decalaration 

/*function name(params) {
    // statements
    // have access to "this" keyword
}

// Function Expression 

// function expression defines a name or an anonymous function 
// An annymous function is a function that has NO name

const name = function(params) {
    // statements
}

// An Arrow function - is a shorter syntax for writing expressions
const name = (params) => {
    // statements
}
*/
/* NOTE: A function is executed only when it is called 
this process is also known as invocation

You can invoke a function by referencing the function named,
followed by an open and closed parenthesis.

Invoking a function */

/*const name = (params) => { 

}

name()*/

function sayHi(name) {
    console.log(`Hi, ${name}`);
}

sayHi('Joe');
sayHi('Jane');

// Every function in javascript returns undefined
// unless otherwise specified

//That means if we don't say what do we want our function to return
// It's always going to be undefined 
// Let's create a function called add 

function add(a, b) {
    return a + b;
}

const sum = add(2, 2);

console.log(sum);

//The return statement not only returns values from a function 
// It assigns them to whatever called the function.
// In this case above its 'sum' 

//Important Rule of Return statement
//It stops the function execution immediately.
 
/*function test() {
    return true; 
    return false;
}

const bool = test();

console.log(bool);*/

//Here the first return function immediately stops the execution 
// of our function and causes our function to return TRUE 

// The code on 84th line 'return false' is never executed 
// We can test it by adding some consolelog

 
function test() {
    console.log(1);
    return true; 
    console.log(2);
    return false;
    console.log(3);
}

const bool = test();

console.log(bool);

//I will only recieve the value of console.log(1)
// As sooon as the function returns something in this case TRUE 
// It doesn'r care about anything else 

//Arrow function 







