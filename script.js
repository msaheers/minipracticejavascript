//let variableName = "New Names";

//console.log(variableName);

// Aditional way for creating variables in Javascript

const variableName = "Welcome to varables";

let x;

console.log(x); 

const name = 'mike';
const age = 25;

const user = {
    name: 'John',
    age: 25,
}

//Dot Notation

console.log(typeof user.name);

//Array

const arr = [1, 2, 3 , 4]

console.log(arr);

const a = 11; 
const b = 10; 

// Greater than 
//console.log(a > b);
// Greater than or equal to 
//console.log(a >= b);
// Less than 
//console.log(a < b); 
//console.log(a <= b);

//console.log(a == b); 

// Not Equal
//console.log(a != b); 

// Strict Equality 
//console.log(a === b );
// Strict Inequality
//crossOriginIsolated.log(a !== b);

//Strict and Loose equality 

// Strict Equality - Behaviour can be easily predicted 
// which leads to less bugs and unexpected results.

// The javascript interpretor compares the value as well their types
//and only returns the TRUE when both are the same  


console.log(20 === "20"); // eventhough remains to be same but they are of differentr types.

//Loose Equality - we use loose equality by using double equal sign

console.log(25 == "25" );
// It does the same underline logic
// The loose equality doesnt compare data types 

// Javascript has two set of equality operators 
// The goood ones : === !===
// The evil twins:  == !==

// The Good ones works the way you would expect
// if the two operands are of the same type and have the same value 
// then the strict equality porduces TRUE 
// aND Strcit Equality produces FALSE 

// The Evil Twins do the right thing when the operands, 
// are of the same type 
// but if they are of different types
// they attempt to change the values 
// the rules by which they do that are complicated 
// an unmemorable 

// These are some of the intresting cases 
// which could casue errors in your applications

/*console.log('' == '0'); //fasle )
console.log(0 == ''); //true
console.log(0 == '0'); //true

console.log(false == 'false'); //false
console.log(false == '0'); //false */

// LogicaL Operators 

// A complete knowledge of logical operators 
//requires the knowledge of 
//if else statements 
//and truthy and falsey values 
// Syntax of the logiccal operators 

//AND &&  => All operands are TRUE, they returns TRUE.
console.log(true && false);
console.log(true && true);
console.log(false && false);
// Trying with multiple conditions 
console.log(true && false && true);
// even one operand is NOT true, it's gnna retuen false.
//, OR || 
console.log(true || false);
console.log(true || true);
console.log(false || false);
// OR operator checkes atlease one operand is TRUE and it returns => TRUE
// NOT !===
// All that it does is it reverse the boolean value
// So if we have a TRUE value and then we add an exclamation mark
// we are basically saying NOT TRUE which is going to return FALSE 

console.log(!true); //returns FALSE 
console.log(!false); //returns TRUE 
// REVERSING THE BOOLEAN VALUE 




