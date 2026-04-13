let operatorLeft, operatorRight, operation, currentState
const container = document.querySelector(".container")
const screenRender = document.querySelector('#screen')
const numberListener = document.querySelector('.numbers-container')
const operatorListener = document.querySelector('.operator-container')
const evaluate = document.querySelector('.evaluate')
const clear = document.querySelector('.clear')
const remove = document.querySelector(".remove")



function add(num1,num2){
    return num1 + num2
}

function subtract(num1,num2){
    return num1-num2
}

function multiply(num1,num2){
    return num1*num2
}

function divide(numerator,dereplaceminator){
    if(dereplaceminator === 0) return "Error"
    else return numerator/dereplaceminator
}

function operate(opLeft,opRight,op){
    let result
    switch(op){
        case "+": result = add(opLeft,opRight)
        break
        case "-": result = subtract(opLeft,opRight)
        break
        case "*": result = multiply(opLeft,opRight)
        break
        case "/": result = divide(opLeft,opRight)
        break
        default : return
    }
    renderReplace(result)
    operatorLeft = String(result)
    operatorRight = null
    operation = null
}

function appendDecimal(targetValue){
    if(operation != null){
            if(!operatorRight) operatorRight = "0"
            if(!operatorRight.includes(".")){
                operatorRight += targetValue
                renderAppend(targetValue)
                currentState = "operatorRight"
            }
    }else {
            if(!operatorLeft) operatorLeft = "0"
            if(!operatorLeft.includes(".")){
                operatorLeft += targetValue
                renderAppend(targetValue)
                currentState = "operatorLeft"
            }
        }
}


function appendNumber(targetValue){
    if(operation != null){
            if(operatorRight != null)
                operatorRight += targetValue 
            else
                operatorRight = targetValue
            renderReplace(operatorRight)
            currentState = "operatorRight"
    }else{
            if(operatorLeft != null)
                operatorLeft += targetValue
            else
                operatorLeft = targetValue
            renderReplace(operatorLeft)
            currentState = "operatorLeft" 
        }
}

numberListener.addEventListener("click", (event) => {
    let target = event.target
    if(!target.value) return
    if(target.value === ".")
    {
        appendDecimal(target.value)
    }
    else{
        appendNumber(target.value)
    }
})

operatorListener.addEventListener("click", (event) => {
    if(operation != null &&
        operatorLeft != null &&
        operatorRight != null ){
        operate(Number(operatorLeft),Number(operatorRight),operation)
        operation = event.target.value
        currentState = "operation"
    }else{
        operation = event.target.value
        currentState = "operation"
    }
})

evaluate.addEventListener("click", () => {
    if(operatorLeft != null &&
        operatorRight != null &&
        operation != null)
        operate(Number(operatorLeft),Number(operatorRight),operation)
})

clear.addEventListener("click", () =>{
    operatorLeft = null
    operatorRight = null
    operation = null
    renderReplace("0")
})

function renderReplace(value){
    screenRender.textContent = value
}

function renderAppend(value){
    screenRender.textContent += value
}

container.addEventListener("click", (event) => {
    let target = event.target
    if(target.classList.contains("remove")){
       checkForLastClicked()
    }
})

function checkForLastClicked(){
    if(currentState === "operatorRight"){
        if(operatorRight) {
            operatorRight = operatorRight.slice(0,-1)
            renderReplace(operatorRight)
        }
    }else if(currentState === "operatorLeft"){
        if(operatorLeft) {
            operatorLeft = operatorLeft.slice(0,-1)
            renderReplace(operatorLeft)
        }
    }else if(currentState ==="operation"){
        if(operation){
            operation = null
        }
    }
}