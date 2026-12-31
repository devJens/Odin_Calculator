const allButtons = document.querySelectorAll("button")
const display = document.getElementById("display")

let currentValue = ""
let oldValue = ""
let operator = null


allButtons.forEach(button => button.addEventListener("click", (e) => {
    operate(e.target.textContent)
    console.log(currentValue, oldValue, operator)
    //calculate(currentValue, oldValue, operator)
}))


function operate(input) {
    currentValue += input
    
    if (input === "+" ||
        input === "-" ||
        input === "x" ||
        input === "/" 
    ) { 
        operator = input 
        oldValue = currentValue.slice(0, - 1)
        currentValue = ""
    } else if(input === "=") {
        calculate(currentValue, oldValue, operator)
    }

    display.textContent = currentValue
}

function calculate(currentValue, oldValue, operator) {
    let result = ""
    let num1 = parseFloat(oldValue)
    let num2 = parseFloat(currentValue)

    if(isNaN(num1) || isNaN(num2)) {
        return }

    switch(operator) {
        case "+":
            result = num1 + num2
            break;

        case "-":
            if(num2 === 0) {
                alert("You can't divide with 0")
                return
            }
            result = num1 - num2
            break;

        case "*":
            result = num1 * num2
            break;

        case "/":
            result = num1 / num2
            break;
    }

    display.textContent = result
    operator = null
    oldValue = result
    currentValue = ""

}