const input = document.querySelector("p");
let obj = {firstNumber:"", firstOperator: "", secondNumber:"", secondOperator:""};
let firstInputBuffer = "";
let secondInputBuffer = "";
let isNumber = false;

function add (firstNumber, secondNumber){
    obj.firstNumber = +firstNumber + +secondNumber;
    if (obj.secondOperator === "="){
        obj.firstOperator = "";
        obj.secondNumber = "";
        obj.secondOperator = "";
        console.table(obj);
        input.innerText = obj.firstNumber;
        
    } else if (["-","+","÷","*"].includes(obj.secondOperator)){
        obj.firstOperator = obj.secondOperator;
        obj.secondNumber = obj.secondOperator = "";
        input.innerText = obj.firstNumber + obj.firstOperator;
    }
}

function subtract (firstNumber, secondNumber){
    obj.firstNumber = +firstNumber - +secondNumber;
    if (obj.secondOperator === "="){
        obj.firstOperator = obj.secondNumber = obj.secondOperator = "";
        input.innerText = obj.firstNumber;
    }
    obj.firstOperator = obj.secondOperator;
    obj.secondNumber = obj.secondOperator = "";
    input.innerText = obj.firstNumber + obj.firstOperator;
}

function multiply (firstNumber, secondNumber){
    obj.firstNumber = +firstNumber * +secondNumber;
    if (obj.secondOperator === "="){
        obj.firstOperator = obj.secondNumber = obj.secondOperator = "";
        input.innerText = obj.firstNumber;
    }
    obj.firstOperator = obj.secondOperator;
    obj.secondNumber = obj.secondOperator = "";
    input.innerText = obj.firstNumber + obj.firstOperator;
}

function divide (firstNumber, secondNumber){
    if(firstNumber === "0" && secondNumber === "0") {
        input.innerText = "indeterminate";
        obj.firstNumber = obj.firstOperator = obj.secondNumber = obj.secondOperator = "";
    } else if (firstNumber != "0" && secondNumber === "0"){
        input.innerText = "undefined";
        obj.firstNumber = obj.firstOperator = obj.secondNumber = obj.secondOperator = "";
    } else if (firstNumber === "0" && secondNumber != "0" && obj.secondOperator === "="){
        obj.firstNumber = +firstNumber / +secondNumber;
        input.innerText = obj.firstNumber;
        obj.firstOperator = obj.secondNumber = obj.secondOperator = "";
    } else if (firstNumber != "0" && secondNumber != "0" && obj.secondOperator === "="){
        obj.firstNumber = +firstNumber / +secondNumber;
        input.innerText = obj.firstNumber;
        obj.firstOperator = obj.secondNumber = obj.secondOperator = "";
    } else{
        obj.firstNumber = +firstNumber / +secondNumber;
        obj.firstOperator = obj.secondOperator;
        input.innerText = obj.firstNumber + obj.firstOperator;
        obj.secondNumber = obj.secondOperator = "";
    }
}

function modulo (firstNumber, secondNumber){
    if(firstNumber === "0" && secondNumber === "0") {
        input.innerText = "undefined";
        obj.firstNumber = obj.firstOperator = obj.secondNumber = obj.secondOperator = "";
    } else if (firstNumber != "0" && secondNumber === "0"){
        input.innerText = "undefined";
        obj.firstNumber = obj.firstOperator = obj.secondNumber = obj.secondOperator = "";
    } else if (firstNumber === "0" && secondNumber != "0" && obj.secondOperator === "="){
        obj.firstNumber = +firstNumber % +secondNumber;
        input.innerText = obj.firstNumber;
        obj.firstOperator = obj.secondNumber = obj.secondOperator = "";
    }else if (firstNumber != "0" && secondNumber != "0" && obj.secondOperator === "="){
        obj.firstNumber = +firstNumber % +secondNumber;
        input.innerText = obj.firstNumber;
        obj.firstOperator = obj.secondNumber = obj.secondOperator = "";
    } else{
    obj.firstNumber = +firstNumber % +secondNumber;
    obj.firstOperator = obj.secondOperator;
    input.innerText = obj.firstNumber + obj.firstOperator;
    obj.secondNumber = obj.secondOperator = "";
    }
}

function isEqualTo (firstNum, firstOperator, secondNum){
    obj.secondOperator = "=";
    operate(firstNum, firstOperator, secondNum);
    isNumber = false;
}

function allClear(){
    input.innerText = "0";
    firstInputBuffer = "";
    secondInputBuffer = "";
    obj.firstNumber = "";
    obj.firstOperator = "";
    obj.secondNumber = "";
    obj.secondOperator = "";
    isNumber = false;
}

function operate (firstNumber, operator, secondNumber){
    switch(operator){
        case "+":
            add(firstNumber, secondNumber);
            break;
        case "-":
            subtract(firstNumber, secondNumber);
            break;
        case "*":
            multiply(firstNumber, secondNumber);
            break;
        case "÷":
            divide(firstNumber, secondNumber);
            break;
        case "%":
            modulo(firstNumber, secondNumber);
    }
}

function populateDisplay(){

    const buttons = document.querySelectorAll("button");
    buttons.forEach(button => button.addEventListener("click", function (e) {
        console.table(e.target.innerText);
        if (["AC"].includes(e.target.innerText)) {
            allClear();
        } else if (obj.firstNumber === "" ){
            if(e.target.innerText === "." && firstInputBuffer === ""){
                firstInputBuffer = 0 + e.target.innerText;
                input.innerText = firstInputBuffer;
            }    
            else if (e.target.innerText === "." && !firstInputBuffer.includes(".") && firstInputBuffer != ""){
                firstInputBuffer += e.target.innerText;
                input.innerText = firstInputBuffer;
                
            }
            else if(["0","1","2","3","4","5","6","7","8","9"].includes((e.target.innerText))){
                firstInputBuffer += e.target.innerText;
                input.innerText = firstInputBuffer;
                
            }
            else if(["-","+","÷","*","=","%"].includes(e.target.innerText) && firstInputBuffer != ""){
                obj.firstOperator = e.target.innerText;
                obj.firstNumber = firstInputBuffer;
                isNumber = true;
                input.innerText = obj.firstNumber + obj.firstOperator;
                firstInputBuffer = "";
            }
        } else if (obj.firstNumber != "" && obj.firstOperator != "" && obj.secondNumber === ""){
            if(e.target.innerText === "." && secondInputBuffer === ""){
                secondInputBuffer = 0 + e.target.innerText;
                input.innerText = obj.firstNumber + obj.firstOperator + secondInputBuffer;
            } 
            else if (e.target.innerText === "." && !secondInputBuffer.includes(".") && secondInputBuffer != ""){
                secondInputBuffer += e.target.innerText;
                input.innerText = obj.firstNumber + obj.firstOperator + secondInputBuffer;
        
            }
            else if(["0","1","2","3","4","5","6","7","8","9"].includes((e.target.innerText))){
                secondInputBuffer += e.target.innerText;
                input.innerText = obj.firstNumber + obj.firstOperator + secondInputBuffer;
                
            }
            else if(["-","+","÷","*","=","%"].includes(e.target.innerText) && secondInputBuffer != ""){
                obj.secondNumber = secondInputBuffer;
                firstInputBuffer = secondInputBuffer = "";

                if(e.target.innerText === "="){
                    isEqualTo(obj.firstNumber, obj.firstOperator, obj.secondNumber);
                } else {
                    obj.secondOperator = e.target.innerText;
                    operate(obj.firstNumber, obj.firstOperator, obj.secondNumber);
                    input.innerText = obj.firstNumber + obj.firstOperator + obj.secondNumber + obj.secondOperator;
                }
            }
        } else if(obj.firstNumber != "" && obj.firstOperator === "" && ["-","+","÷","*","%"].includes(e.target.innerText)){
            obj.firstOperator = e.target.innerText;
            input.innerText = obj.firstNumber + obj.firstOperator;
            firstInputBuffer = "";
        } else if (!isNumber){
            obj.firstNumber = "";
            if(e.target.innerText === "." && firstInputBuffer === ""){
                firstInputBuffer = 0 + e.target.innerText;
                input.innerText = firstInputBuffer;
            }    
            else if (e.target.innerText === "." && !firstInputBuffer.includes(".") && firstInputBuffer != ""){
                firstInputBuffer += e.target.innerText;
                input.innerText = firstInputBuffer;
                
            }
            else if(["0","1","2","3","4","5","6","7","8","9"].includes((e.target.innerText))){
                firstInputBuffer += e.target.innerText;
                input.innerText = firstInputBuffer;
                console.log(obj.firstNumber, obj.firstOperator);
            }
            else if(["-","+","÷","*","=","%"].includes(e.target.innerText) && firstInputBuffer != ""){
                obj.firstOperator = e.target.innerText;
                obj.firstNumber = firstInputBuffer;
                input.innerText = obj.firstNumber + obj.firstOperator;
                console.log(obj.firstNumber, obj.firstOperator);
                firstInputBuffer = "";
                isNumber = true;
            }
        }
        
        
    }));
}
populateDisplay();