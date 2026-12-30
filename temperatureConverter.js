function celsiusToFahrenheit(celsius){
    return  ((celsius * 9/5) + 32) ;

}
function fahrenheitToCelsius(fahrenheit){
    return ((fahrenheit - 32) * 5/9) ;
}
function formatTemperature(value, unit){
    if (unit == 'C'){
        return  fahrenheitToCelsius(value)+ ' C';
    } else {
        return celsiusToFahrenheit(value) + ' F';
    }
}