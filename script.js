
function runAll(){
    var out = "";

    // ===== b =====
    var b = 82;
    if(b++ === 83){
        alert("given condition for variable b is true");
        out += "b: Alert Show hua - b++ === 83<br>";
    } else {
        out += "b: Alert nahi chala. b++ === 82 tha, phir b 83 ho gaya<br>";
    }

    // ===== c =====
    var c = 12;
    if(c++ === 13){ // 12 === 13 false. phir c = 13
        alert("condition 1 is true");
        out += "c1: Alert chala<br>";
    } else {
        out += "c1: Alert nahi chala<br>";
    }

    if(c === 13){ // ab c = 13
        alert("condition 2 is true");
        out += "c2: Alert chala<br>";
    }

    if(++c < 14){ // ++c = 14, 14 < 14 false
        alert("condition 3 is true");
        out += "c3: Alert chala<br>";
    } else {
        out += "c3: Alert nahi chala<br>";
    }

    if(c === 14){ // c = 14
        alert("condition 4 is true");
        out += "c4: Alert chala<br>";
    }

    // ===== d =====
    var materialCost = 20000;
    var laborCost = 2000;
    var totalCost = materialCost + laborCost; // 22000
    if(totalCost === laborCost + materialCost){ // 22000 === 22000 true
        alert("The cost equals");
        out += "d: The cost equals alert chala<br>";
    }

    // ===== e =====
    if(true){
        alert("True");
        out += "e1: True alert chala<br>";
    }
    if(false){
        alert("False");
        out += "e2: False alert chala<br>";
    } else {
        out += "e2: False wala alert nahi chala<br>";
    }

    document.getElementById("output").innerHTML = out;
}


// ===== Qf =====
function checkString() {
    if("car" < "cat"){
        alert("car is smaller than cat");
        document.getElementById("qf").innerHTML = "Result: Alert will be shown. Because 'c' same, 'a' same, 'r' < 't' so 'car' < 'cat' is TRUE";
    } else {
        document.getElementById("qf").innerHTML = "Result: False";
    }
}

// ===== Q6 =====
function makeMarksheet() {
    var sub1 = Number(prompt("Enter marks of Subject 1 out of 100:"));
    var sub2 = Number(prompt("Enter marks of Subject 2 out of 100:"));
    var sub3 = Number(prompt("Enter marks of Subject 3 out of 100:"));

    var totalMarks = 300;
    var marksObtained = sub1 + sub2 + sub3;
    var percentage = (marksObtained / totalMarks) * 100;
    percentage = percentage.toFixed(2); // 2 decimal tak

    var grade = "";
    var remarks = "";

    if(percentage >= 80){
        grade = "A-one";
        remarks = "Excellent";
    } else if(percentage >= 70){
        grade = "A";
        remarks = "Good";
    } else if(percentage >= 60){
        grade = "B";
        remarks = "You need to improve";
    } else {
        grade = "Fail";
        remarks = "Sorry";
    }

    // Marks Sheet display
    document.getElementById("marksheet").innerHTML = `
        <h3>Marks Sheet</h3>
        <b>Total marks :</b> ${totalMarks} <br>
        <b>Marks obtained :</b> ${marksObtained} <br>
        <b>Percentage :</b> ${percentage}% <br>
        <b>Grade :</b> ${grade} <br>
        <b>Remarks :</b> ${remarks}
    `;
}


// ===== Q7: Guess Game =====
function guessGame() {
    var secretNumber = 7; // 1 to 10 ke beech me koi bhi number rakh sakte ho
    var guess = Number(prompt("Guess the secret number between 1 to 10:"));
    
    if(guess === secretNumber){
        document.getElementById("q7").innerHTML = "Bingo! Correct answer";
        alert("Bingo! Correct answer");
    } else if(guess + 1 === secretNumber){
        document.getElementById("q7").innerHTML = "Close enough to the correct answer";
        alert("Close enough to the correct answer");
    } else {
        document.getElementById("q7").innerHTML = "Wrong guess. Secret number was " + secretNumber;
    }
}

// ===== Q8: Divisible by 3 =====
function checkDivisible() {
    var num = Number(prompt("Enter a number to check divisible by 3:"));
    if(num % 3 === 0){
        document.getElementById("q8").innerHTML = num + " is divisible by 3";
        alert(num + " is divisible by 3");
    } else {
        document.getElementById("q8").innerHTML = num + " is NOT divisible by 3";
    }
}

// ===== Q9: Even or Odd =====
function checkEvenOdd() {
    var num = Number(prompt("Enter a number to check Even or Odd:"));
    if(num % 2 === 0){
        document.getElementById("q9").innerHTML = num + " is an Even number";
        alert(num + " is an Even number");
    } else {
        document.getElementById("q9").innerHTML = num + " is an Odd number";
        alert(num + " is an Odd number");
    }
}

// ===== Q10: Temperature Weather =====
function checkWeather() {
    var temp = Number(prompt("Enter temperature:"));
    var message = "";
    if(temp > 40){
        message = "It is too hot outside.";
    } else if(temp > 30){
        message = "The Weather today is Normal.";
    } else if(temp > 20){
        message = "Today's Weather is cool.";
    } else if(temp > 10){
        message = "OMG! Today's weather is so Cool.";
    } else {
        message = "Very Cold Weather!";
    }
    document.getElementById("q10").innerHTML = "Temperature: " + temp + "°C → " + message;
    alert(message);
}

// ===== Q11: Calculator =====
function calculator() {
    var num1 = Number(prompt("Enter First number:"));
    var num2 = Number(prompt("Enter Second number:"));
    var op = prompt("Enter Operation: + , - , * , / , %");

    var result;
    if(op === "+"){
        result = num1 + num2;
    } else if(op === "-"){
        result = num1 - num2;
    } else if(op === "*"){
        result = num1 * num2;
    } else if(op === "/"){
        result = num1 / num2;
    } else if(op === "%"){
        result = num1 % num2;
    } else {
        result = "Invalid Operator";
    }

    document.getElementById("q11").innerHTML = num1 + " + op + " + num2 + " = " + result;
    alert("Result: " + result);
}


