let name ='titus'
let age  = 24
const country = 'cameroun'

let message=`hello ${name}`

let student={
    name:"yos ",
    age: 22,
    isStudent:true
}


console.log(student)
console.log(message)
console.log(age)
console.log(name)
console.log(country)

   function add (a,b) {
    return a+b;
   }
 
   console.log(20+60)

    function mul (a,b) {
    return a*b;
   }

   console.log(20*60)

   function div (a,b) {
    return a/b;
   }

 
function greet(age){
    console.log("hello"  + age)
}

greet("titus")



const subtract = (a, b) => a - b;

subtract(10,20)


const languages = ["JavaScript", "Python", "PHP", "Java"];


languages.includes("Java")
languages.slice(1,2);

console.log(languages)