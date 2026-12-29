


let age = 58

if (age<13) {
    console.log("child");
}else if (age <=17){
    console.log("teeneger");
}else if (age<=59){
    console.log("older");
}else {
    console.log ("veteran")
}
let day =4

switch (day) {
case 1:
console.log("monday")
break;
case 2:
console.log("teusday")
break;
case 3:
console.log("wednesday")
break;
case 4:
console.log("thursday")
break;
case 5:
console.log("friday")
break;
case 6:
console.log("satuday")
break;
case 7:
console.log("sunday")
break;
default:
console.log("none")
}

let  i=1

for (let i=1 ; i<=100 ;i++) {
    console.log(i)
}



for (let i= 1 ; i<=10; i++){
    console.log(`${i}*7=${i*7}`)
}

for (i=1 ; i<=50;i++){
    console.log(i%2)
}

 function checkGrade(score) {

    if (score < 0 || score > 100){
        return "ivalid"
    }else if (score >=80){
        return "ecellent "
    }else if (score >=70){
        return "very good "
    }else if (score >=60){
        return " good"
    }else if (score >=50){
       return "pass "
    }else {
        return "fail "
    }

 }


 console.log(checkGrade(89))
 console.log(checkGrade(52))
 console.log(checkGrade(1))



function calculateDiscount(price) {
    if (price >= 100000) {
        let discount = price * 0.20;
        let finalPrice = price - discount;
        console.log("Discount: 20%");
        console.log("Final price:", finalPrice);

    } else if (price >= 50000) {
        let discount = price * 0.10;
        let finalPrice = price - discount;
        console.log("Discount: 10%");
        console.log("Final price:", finalPrice);

    } else {
        console.log("No discount");
        console.log("Final price:", price);
    }
}

calculateDiscount(75000);


function calculateArea (width, height){
    return width * height
}


let result = calculateArea (4,40)



console.log(result)

  
function isAdult(age) {
    if (age >=18){
        return true
    }else {
        return false 
    }
}

isAdult(17)

console.log(isAdult(20))

function withdraw(balance, amount){
    if (amount <= 0){
        return " Invalid amount "
    }else if ( amount > balance) {
        return " Insufficient balance "
    }else {
        let result =  balance - amount
        return `newbalance:${result}`
    }
}

console.log(withdraw(100000, 20000))
console.log(withdraw(100000, 150000))
console.log(withdraw(100000, 0))

function bankAccount(balance, amount, operation){
if (amount <= 0){
    return " Invalid amount "
}else if (operation === "deposit"){
    return balance + amount
}else if (operation === "withdraw" && amount > balance) {
    return " Insufficient balance "
}else if (operation === "withdraw" &&  amount <= balance){
    return balance - amount
}
 return "Invalid operation"

}

console.log(bankAccount(100000, 20000, "deposit"))
console.log(bankAccount(100000, 30000, "withdraw"))
console.log(bankAccount(100000, 150000, "withdraw"))
console.log(bankAccount(100000, 5000, "transfer"))



function bankAccount(balance, amount, operation){
 switch (operation)  {
case ("deposit"):
    if (amount <= 0){
        return " Invalid amount "
    }
return balance + amount
 case ("withdraw"):
    if ( amount > balance  ){
        return " Insufficient balance "
    }
     if ( amount <= balance  ){
    }
return balance - amount 
case "check":
            return balance;

        default:
            return "Invalid operation";
 } 


 }

 console.log(bankAccount(100000, 20000, "deposit"))
console.log(bankAccount(100000, 30000, "withdraw"))
console.log(bankAccount(100000, 0, "check"))


function bankAccount(balance, amount, operation, receiverBalance) {

    if (!Number.isFinite(balance) || balance < 0) {
        return "Invalid balance";
    }

    switch (operation) {

        case "deposit":
            if (!Number.isFinite(amount) || amount <= 0) {
                return "Invalid amount";
            }
            return balance + amount;

        case "withdraw":
            if (!Number.isFinite(amount) || amount <= 0) {
                return "Invalid amount";
            }
            if (amount > balance) {
                return "Insufficient balance";
            }
            return balance - amount;

        case "transfer":
            if (!Number.isFinite(amount) || amount <= 0) {
                return "Invalid amount";
            }
            if (amount > balance) {
                return "Insufficient balance";
            }
            if (!Number.isFinite(receiverBalance) || receiverBalance < 0) {
                return "Invalid receiver balance";
            }

            return {
                senderBalance: balance - amount,
                receiverBalance: receiverBalance + amount
            };

        case "check":
            return balance;

        default:
            return "Invalid operation";
    }
}


    
























