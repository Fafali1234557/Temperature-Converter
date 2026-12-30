let a = ((celsius * 9/5) + 32);
function celsiusToFahrenheit(celsius){
    return  a ;

}
 let b = ((fahrenheit - 32) * 5/9)
function fahrenheitToCelsius(fahrenheit){
 
    return b ;
}
function formatTemperature(value, unit){
    if (unit == 'C'){
        return  b + ' C';
    } else {
        return a + ' F';
    }
}
const fahrenheit = celsiusToFahrenheit(25);
console.log(formatTemperature(fahrenheit, 'F'));

const celsius = fahrenheitToCelsius(68);
console.log(formatTemperature(celsius, 'C'));

const freezingFahrenheit = celsiusToFahrenheit(0);
console.log(formatTemperature(freezingFahrenheit, 'F'));

const freezingCelsius = fahrenheitToCelsius(32);
console.log(formatTemperature(freezingCelsius, 'C'));