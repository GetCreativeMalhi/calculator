function add (firstNumber, secondNumber){
    return firstNumber + secondNumber;
}

function subtract (firstNumber, secondNumber){
    return firstNumber - secondNumber;
}

function multiply (firstNumber, secondNumber){
    return firstNumber * secondNumber;
}

console.log(multiply(add(3,4), subtract(4, -9)));

function divide (firstNumber, secondNumber){
    if(firstNumber === 0 && secondNumber === 0) {
        return "indeterminate";
    } else if (firstNumber != 0 && secondNumber === 0){
        return "undefined";
    }
        return firstNumber / secondNumber;
}

console.log(divide(9, 0));
console.log(divide(0, 0));
console.log(divide(0, 9));
