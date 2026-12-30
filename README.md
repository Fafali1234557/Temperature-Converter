# Temperature-Converter

A small JavaScript temperature converter that includes helpers for converting
between Celsius and Fahrenheit and formatting temperature values for display.

## Available functions

- `celsiusToFahrenheit(celsius)` - Converts Celsius to Fahrenheit and returns a number.
- `fahrenheitToCelsius(fahrenheit)` - Converts Fahrenheit to Celsius and returns a number.
- `formatTemperature(value, unit)` - Formats a value with a unit, such as `"77 F"` or `"20 C"`.

## Prerequisites

Install [Node.js](https://nodejs.org/) (which includes `npm`) before running
the project.

## Run the project

1. Clone the repository:

   ```bash
   git clone https://github.com/Fafali1234557/Temperature-Converter.git
   ```

2. Open the project directory:

   ```bash
   cd Temperature-Converter
   ```

3. Run the JavaScript file:

   ```bash
   node temperatureConverter.js
   ```

The program prints the sample conversions to the terminal:

```text
77 F
20 C
32 F
0 C
```

## Example usage

Add or edit calls in `temperatureConverter.js`, for example:

```js
const fahrenheit = celsiusToFahrenheit(25);
console.log(formatTemperature(fahrenheit, 'F'));

const celsius = fahrenheitToCelsius(68);
console.log(formatTemperature(celsius, 'C'));

const freezingFahrenheit = celsiusToFahrenheit(0);
console.log(formatTemperature(freezingFahrenheit, 'F'));

const freezingCelsius = fahrenheitToCelsius(32);
console.log(formatTemperature(freezingCelsius, 'C'));
```
https://roadmap.sh/projects/js-temperature-converter