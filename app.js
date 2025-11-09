// Q1: Alerts 
alert("Welcome")
// Q2: Variables for Strings
var firstName = "hanzala"
console.log(firstName)
// Q3: Variables for Numbers
var one = 1
var two = 2
console.log(one + two)
// Q4: Variable Names: Legal and Illegal
console.log(" Q4: Variable Names: Legal and Illegal illegal variables start with numbers, @ , # etc illegal variables also contain spaces legal variables start from alphabet, _, $ doesn't contain spaces")
// Q5: Math Expressions: Familiar Operators
var num1 = 2
var num2 = 8
console.log(num1 + num2)
console.log(num1 - num2)
console.log(num1 * num2)
console.log(num1 / num2)
// Q6: Math Expressions: Unfamiliar Operators
// Q6a: Modulus (%) Operator 
// Topic: Math Operators / Modulus 
// Task: Check if a number is even or odd using %.
var even = +prompt("enter any number")
if (even % 2 == 0) { alert("EVEN") }
else { alert("ODD") }
// Q6b: Pre/Post Increment & Decrement Operators
var pre = 10
console.log(++pre)
// pre increment add 1 in the value so the value of var pre is 10 after using pre incrementthe value becomes 11 
console.log(--pre)
// pre decrement also work same as pre increment , it subtracts 1 from the value after pre increment value was 11 then i use pre decrement so the value beomes 10
var post = 5
console.log(post++)
console.log(post)
// post increment also work same as pre increment but it shows the output in next line of code 
console.log(post--)
console.log(post)
// post decrement also work same as pre decrement but it shows the output in next line of code 
// Q7: Concatenating Text Strings 
// Topic: Strings / Concatenation 
// Task: Combine two string variables (e.g., first name and last name) to display a message.
var fname = "Hanzala "
var fatherName = "Amin"
console.log(fname + fatherName)
// Q8: Prompts 
// Topic: User Input / Prompt 
// Task: Ask the user for their favorite color and display a message.
var color = prompt("what is your favourite color?")
if (color = color) { alert("your favourite color is " + color) }
// Q9: if Statements
var number = +prompt("enter any number greater than 10")
if (number > 10) { alert("True") }
else { alert("False") }
// Q10: Comparison Operators 
console.log(5 == "5")
console.log(5 === "5")
// if we use == it will only compare value but if we write === it will also compare data type
// Q11: if...else and else if Statements
var marks = +prompt("enter your marks")
if (marks >= 80 && marks <= 100) { alert("A Grade") }
else if (marks >= 60 && marks <= 79) { alert("B Grade") }
else if (marks >= 40 && marks <= 59) { alert("C Grade") }
else { alert("Fail") }
// Bonus Task
var value1 = +prompt("Enter first number")
var oper = prompt("Enter operator (+, -, *, /)")
var value2 = +prompt("Enter second number")
if (oper === "+"){alert(value1 + value2)}
else if (oper === "-"){alert(value1 - value2)}
else if (oper === "*"){alert(value1 * value2)}
else if (oper === "/"){alert(value1 / value2)}
else {alert("wrong operator")}
