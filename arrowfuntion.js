//The modern way of writing Javascript function. 

//How the arrow function is different from normal function.

//Arrow functions do not create values, this is a special reserved javascript keyword

const square = number => {
    return number * number;
}

const square1 = number => number * number;

const result = square(5)
const result1 = square1(10)

console.log(result); 

// Arrow function also have a shorter and more concise version 
// Whenever we have only one return statement inside of an arrow function 
// abslutely nothing else, 
// we can return instantly in one line.

/*const square = (number) => number * number;

const result = square(5)

console.log(result);*/

//When you have only one parameter, sometimes we are able to find 
// people remove the parenthesis  and it works
// But if you have more than one parameters, like a, b, removing the parentesis doesnt wor k

