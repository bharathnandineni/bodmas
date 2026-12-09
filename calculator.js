let num1=10;
let num2=8;
document.getElementById("num1").innerText=num1;
document.getElementById("num2").innerText=num2;

btn1=document.getElementById("add");
btn2=document.getElementById("subtract");
btn3=document.getElementById("multiply");
btn4=document.getElementById("divide");

answer=document.getElementById("ans");

function addition(){
    answer.innerText=num1+num2;
}
function subtraction(){
    answer.innerText=num1-num2;
}
function multiplication(){
    answer.innerText=num1*num2;
}
function division(){
    answer.innerText=num1/num2;
}

btn1.addEventListener("click",addition);
btn2.addEventListener("click",subtraction);
btn3.addEventListener("click",multiplication);
btn4.addEventListener("click",division);