const prompt = require ("prompt-sync")(); 
//! Andrés Alfonso
let temp;

//* Función para convertir la temperatura
function convTemp(temperatura){
    
    let farenheit = (temperatura*(9/5)) + 32;
    let kelvin = temperatura + 273.15;
    console.log("La temperatura de " + temperatura + "°C" + "es igual a " + kelvin + "°K");
    console.log("La temperatura de " + temperatura + "°C" + "es igual a " + farenheit + "°F");
}


//* Verificar que se ingresa un número
//* De lo contrario pedir ingresar nuevamente
while (true) {

    temp = parseFloat(prompt("Ingrese la temperatura en grados Celsius: "));

    if (!isNaN(temp) && temp !== "") {
        break;
    }
    console.log("✖️ Ingrese unicamente un valor númerico! ")
}

//* Asignación de atributos a la función
convTemp(temp);

