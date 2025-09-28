//assaingment=1  একটি সংখ্যাকে num নামে variable এ রাখো। চেক করো — এটি Even না Odd।

Num = 5;
if( Num % 2 === 0  ){
  console.log( Num + "This Is Even")
} else {
  console.log( Num + "This Is ODD")
} 

//assaingment=2 একটি সংখ্যাকে number নামে variable এ রাখো। বলো — এটি Positive, Negative, না Zero।

 let number =  2 ;
if (number > 0 ){
console.log( "This Is Posstive number")
}else if( number < 0){
 console.log( "This Is Nagetive Number")
}  else  {
  console.log("This Is Zero")
}

//assaingment =3. age নামে variable এ বয়স রেখে চেক করো — সে Adult (18+) না Minor।

let age  = 15 ;
if(age >=18 ){
  console.log("This Person Is Adult")
} else if( age < 18 ){
  console.log("This Person Is Minor")
}


// assaingment =4. দুটি সংখ্যা a এবং b variable এ রেখে বলো — কোনটি বড়।

let a = 20;
let b = 10;

if( a > b){
  console.log(" A Is The Largest  Number");
}else if( b > a){
  console.log("B Is The Largest Number")
}else{
  console.log("Both Number Are Same")
}

//assaingment =5. একটি সংখ্যা x variable এ রেখে চেক করো — এটি ৫ দ্বারা বিভাজ্য কিনা।

let x = 22 ;

if(x % 5 == 0){
  console.log("Perfect  Number")
}else {
  console.log("It's Not A perfect Number")
}

//assaingment= 6. marks নামে variable এ নম্বর রেখে নিচের রুল অনুযায়ী Grade বের করো:

let marks =69;
if(marks >= 80){
  console.log("Your CGPA IS A ")
}else if(marks >=70){
  console.log("Your CGPA IS B ")
}else if(marks >=60 ){
  console.log("Your CGPA IS C ")

}else{
  console.log("Your CGPA IS F ")
}

//Assaingment=7. year নামে variable এ একটি বছর রেখে চেক করো — এটি Leap Year কি না।

let year = 2024 ; 
if(year % 4 === 0){
  console.log("This is Leap Year")
}else{
  console.log("It's not a leap year")
}

//passwordLength নামে variable এ পাসওয়ার্ডের length সংখ্যা হিসেবে রেখে চেক করো — যদি ৮ বা তার বেশি হয় তবে “Strong”, না হলে “Weak”।

let passwordLength = 15;
if(passwordLength >=8){
  console.log("Password Is Storng")
}else{
  console.log("Password IS Week")
}


//assaingmenst=9. num নামে variable এ একটি সংখ্যা রেখে চেক করো — এটি 10 থেকে 50 এর মধ্যে আছে কিনা।

let num =11;
if( num  >=10 && num <=50){
  console.log("This  Number Is Here  (between 10 to 50)")
}else{
  console.log("Number Isn't Here (between 10 to 50)")
}


//assaingment=10. num1, num2, এবং operator নামে তিনটি variable রাখো (operator হবে "+", "-", "*", "/")। তারপর if–else দিয়ে সঠিক ফলাফল বের করো।

let num1 = 30;
let num2 = 20;
let operator = "+" ;
if( operator == "+" )
{
  console.log(num1 + num2)
}else if (operator == "-"){
  console.log(num1  - num2)
}else if ( operator == "*"){
  console.log(num1 * num2)
}else if(operator == "/"){
  console.log(num1 / num2 )
}else{
  console.log("Opearetor Not Found")
}






