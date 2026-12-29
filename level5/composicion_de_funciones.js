const celsiusAFahrenheit = (c) => (c * 9 / 5) + 32;
const fahrenheitACelsius = (f) => (f - 32) * 5 / 9;
const mostrarConversion = (celsius) => {
    const fahrenheit = celsiusAFahrenheit(celsius);
    return `${celsius}°C equivalen a ${fahrenheit.toFixed(1)}°F`;
};
console.log(mostrarConversion(25));