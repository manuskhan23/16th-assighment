var city=prompt("Please Enter City")
if (city == "karachi") {
    document.write("Welcome to city of lights <br>")
}
var gender=prompt("Please Enter gender")
if (gender == "male") {
    document.write("Good Morning Sir <br>")
} else if(gender == "female"){
    document.write("Good Morning Ma'am <br>")
}
var color=prompt("Please Enter color")
if (color == "red") {
    document.write("Must Stop <br>")
} else if(color == "yellow"){
    document.write("Ready to Move <br>")
} else if(color == "green"){
    document.write("Move Now <br>")
}
var fuel=+prompt("Please Enter Your Car Fuel")
if (fuel < 0.25 ) {
    document.write("Please refill the fuel in your car <br>")
}
// q5
// true
var a = 4; 
if (++a === 5){ 
document.write("given condition for variable a is true<br>"); 
} 
// false
var b = 82; 
if (b++ === 83){ 
document.write("given condition for variable b is true"); 
} 
// false
var c = 12; 
if (c++ === 13){ 
document.write("condition 1 is true"); 
} 
// true
if (c === 13){ 
document.write("condition 2 is true<br>"); 
} 
// false
if (++c < 14){ 
document.write("condition 3 is true"); 
} 
// true
if(c === 14){ 
document.write("condition 4 is true<br>"); 
} 
// true
var materialCost = 20000; 
var laborCost = 2000; 
var totalCost = materialCost + laborCost; 
if (totalCost === laborCost + materialCost){ 
document.write("The cost equals<br>"); 
} 
// true
if (true){ 
document.write("True<br>"); 
} 
// false
if (false){ 
document.write("False"); 
} 
// true
if("car" < "cat"){ 
document.write("car is smaller than cat <br>"); 
} 
var sub1 = +prompt("Enter marks of english out of 100")
var sub2 = +prompt("Enter marks of maths out of 100 ")
var sub3 = +prompt("Enter marks of urdu out of 100 ")
var total = 300
var obtained = sub1 + sub2 + sub3
var percentage = (obtained / total) * 100
document.write("<h1>Marksheet</h1><br><br>")
document.write("Total Marks: " + total + "<br>")
document.write("Marks Obtained: " + obtained + "<br>")
document.write("Percentage: " + percentage + "%<br>")
if (percentage >= 80 ){
document.write("Grade: A-one<br>Remarks: Excellent<br><br>")
}
else if (percentage >= 70){
document.write("Grade: A<br>Remarks: Good<br><br>")
}
else if (percentage >= 60){
document.write("Grade: B<br>Remarks: You need to improve<br><br>")
}
else {
document.write("Grade: Fail<br>Remarks: Sorry <br><br>")
}
var secret = 7
var guess = +prompt("Guess the secret number (1-10)")
document
if (guess === secret){
document.write("Bingo! Correct answer")
}
else if (guess +- 1 === secret){
document.write("Close enough to the correct answer")
}
else {
document.write("Try again!")
}
var num = +prompt("Enter a number")
if (num % 3 === 0){
document.write("The number is divisible by 3")
}
else {
document.write("The number is not divisible by 3")
}

if (num % 2 === 0){
document.write("The number is Even")
}
else {
document.write("The number is Odd")
}
var temp = +prompt("Enter temperature")
if (temp >= 40){
document.write("It is too hot outside.")
}
else if (temp >= 30){
document.write("The Weather today is Normal.")
}
else if (temp >= 20){
document.write("Today’s Weather is cool.")
}
else if (temp >= 10){
document.write("OMG! Today’s weather is so Cool.")
}
var num1 = +prompt("Enter first number")
var num2 = +prompt("Enter second number")
var op = prompt("Enter operation (+, -, *, /, %)")
if (op === "+"){
document.write("Result: " + (num1 + num2))
}
else if (op === "-"){
document.write("Result: " + (num1 - num2))
}
else if (op === "*"){
document.write("Result: " + (num1 * num2))
}
else if (op === "/"){
document.write("Result: " + (num1 / num2))
}
else if (op === "%"){
document.write("Result: " + (num1 % num2))
}
else {
document.write("Invalid operation")
}
var char=prompt("Enter a character:")
if(!isNaN(char)){document.write("It is a number<br>")}
else if(char>="A"&&char<="Z"){document.write("It is an uppercase letter<br>")}
else if(char>="a"&&char<="z"){document.write("It is a lowercase letter<br>")}
else{document.write("Invalid character<br>")}
var num1=+prompt("Enter first integer:"),num2=+prompt("Enter second integer:")
if(num1>num2){document.write("Larger number is "+num1+"<br>")}
else if(num2>num1){document.write("Larger number is "+num2+"<br>")}
else{document.write("Both numbers are equal<br>")}
var num=+prompt("Enter a number:")
if(num>0){document.write("Positive number<br>")}
else if(num<0){document.write("Negative number<br>")}
else{document.write("Zero<br>")}
var ch=prompt("Enter a single character:").toLowerCase()
if(ch=="a"||ch=="e"||ch=="i"||ch=="o"||ch=="u"){document.write("true<br>")}
else{document.write("false<br>")}
var correctPassword="12345"
var inputPassword=prompt("Enter your password:")
if(!inputPassword){document.write("Please enter your password<br>")}
else if(inputPassword===correctPassword){document.write("Correct! The password you entered matches the original password<br>")}
else{document.write("Incorrect password<br>")}
var greeting;var hour=13
if(hour<18){greeting="Good day"}
else{greeting="Good evening"}
document.write(greeting+"<br>")
var time=+prompt("Enter time in 24-hour format like 1900:")
if(time>=0&&time<1200){document.write("Good Morning<br>")}
else if(time>=1200&&time<1700){document.write("Good Afternoon<br>")}
else if(time>=1700&&time<2100){document.write("Good Evening<br>")}
else if(time>=2100&&time<=2359){document.write("Good Night<br>")}
else{document.write("Invalid time<br>")}