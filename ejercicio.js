let numero = parseInt(prompt("Ingresa un número entero positivo:"));

if (isNaN(numero) || numero < 0) {
    console.log("Por favor, ingresa un número entero positivo.");
    alert("Por favor, ingresa un número entero positivo.");
} else {
    let factorial = 1;

    
    for (let i = 1; i <= numero; i++) {
        factorial *= i;
    }

    console.log(`El factorial de ${numero} es: ${factorial}`);
    alert(`El factorial de ${numero} es: ${factorial}`);
}