const allButtons = document.querySelectorAll("button")
const display = document.getElementById("display")

let currentValue = ""
let oldValue = ""
let operator = null
let result = ""
let shouldReset = false


allButtons.forEach(button => button.addEventListener("click", (e) => {
    operate(e.target.textContent)
    // console.log(`currentValue: ${currentValue}, oldValue: ${oldValue}, operator: ${operator}`)
}))


function operate(input) {
    let operatorInput = input === "+" || input === "-" || input === "x" || input === "/"
    
    if(input !== "=" && !operatorInput && input !== "clr") {
        if(shouldReset) {
            currentValue = ""
            shouldReset = false
        }
        currentValue += input
        display.textContent = currentValue
    }
 
    if (operatorInput && oldValue === "") { 
        operator = input 
        oldValue = currentValue
        currentValue = ""
        display.textContent = `${oldValue} ${operator}`
    } else if(operatorInput && operator !== null) {
        calculate()
        oldValue = currentValue
        currentValue = ""
        operator = input
    }
    
    if(oldValue !== "") {
        display.textContent = `${oldValue} ${operator} ${currentValue}`
    }
 
    if(input === "=") {
        calculate()
        return
    }

    if(input === "clr") {
        currentValue = ""
        oldValue = ""
        operator = null
        result = ""
        display.textContent = ""
        shouldReset = false
        return
    }
   
}

function calculate() {
    let num1 = parseFloat(oldValue)
    let num2 = parseFloat(currentValue)

    if(isNaN(num1) || isNaN(num2)) {
        return }

    switch(operator) {
        case "+":
            result = num1 + num2
            break;

        case "-":
            result = num1 - num2
            break;

        case "x":
            result = num1 * num2
            break;

        case "/":
            if(num2 === 0) {
                alert("You can't divide with 0")
                return
            }
            result = num1 / num2
            break;
    }

    if(result % 1 !== 0) {
        display.textContent = result.toFixed(2)
    } else {
        display.textContent = result
    }

    operator = null
    currentValue = result.toString()
    oldValue = ""
    shouldReset = true
}

