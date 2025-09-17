const prompt = require('prompt-sync')({sigint: true});

function calculadora(operador1, operando, operador2) {
    switch (operando) {
        case "+": return operador1 + operador2;
        case "-": return operador1 - operador2;
        case "*": return operador1 * operador2;
        case "/": 
            if (operador2 === 0) throw new Error("División por cero no permitida");
            return operador1 / operador2;
        default: throw new Error("Operación no soportada");
    }
}

function main() {
    console.log("Calculadora simple. Puede elegir salir después de cada operación.");

    let salir = false;

    do {
        try {
            let input1 = prompt("Ingrese el primer operando: ");
            let operador1 = parseFloat(input1);
            if (isNaN(operador1)) throw new Error("Debe ingresar un número válido");

            let operando = prompt("Ingrese la operación (+, -, *, /): ");

            let input2 = prompt("Ingrese el segundo operando: ");
            let operador2 = parseFloat(input2);
            if (isNaN(operador2)) throw new Error("Debe ingresar un número válido");

            let resultado = calculadora(operador1, operando, operador2);
            console.log(`Resultado: ${resultado}`);
        } catch (e) {
            console.error("Error:", e.message);
        }

        let respuesta = prompt("¿Desea realizar otra operación? (S/N): ");
        if (!respuesta || respuesta.toLowerCase().at(0) !== 's') {
            salir = true;
        }
        console.log("-----------------------");
    } while (!salir);

    console.log("¡Calculadora finalizada!");
}

main();
