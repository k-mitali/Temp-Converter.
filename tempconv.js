let numEntered = document.getElementById("degree"); 
let inputUnit = document.getElementById("tempin") ;
let convto = document.getElementById("convto"); 
let button = document.getElementById("conversion"); 
let output = document.getElementById("result"); 

button.addEventListener("click", function(){ 
    let value = Number(numEntered.value); 
    let fromUnit = inputUnit.value; 
    let toUnit = convto.value; 
    if (numEntered.value === ""){ 
        output.innerText="Plese enter a value"; 
        return; 
    } 
    let celsiusValue; 
    if(fromUnit === "Celsius"){ 
        celsiusValue = value; 
    } 
    else if(fromUnit === "Faherenheit"){ 
        celsiusValue = (value -32) * 5/9; 
    } 
    else if(fromUnit === "Kelvin"){ 
        celsiusValue = value -273.15; 
    }

let finalResult; 

if(toUnit === "Celsius"){ 
    finalResult = celsiusValue; 
} 
else if (toUnit === "Faherenheit") { 
    finalResult = (celsiusValue *9/5) + 32; 
} 
else if (toUnit === "Kelvin") { 
    finalResult = celsiusValue+273.15;
} 
output.innerText = finalResult.toFixed(2);
})  

