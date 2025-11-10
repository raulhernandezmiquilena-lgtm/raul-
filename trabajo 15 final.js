function iniciarCuentaRegresiva() {

    const entradaUsuario = prompt("Por favor, introduce un número entero para la cuenta regresiva:");

    if (entradaUsuario === null || entradaUsuario.trim() === '') {
        console.log("Operación cancelada o entrada vacía.");
        return;
    }

    const numeroInicial = parseInt(entradaUsuario, 10);

    if (isNaN(numeroInicial) || !Number.isInteger(numeroInicial)) {
        console.log("Entrada no válida. Por favor, introduce un número entero.");
        return;
    }

    if (numeroInicial < 0) {
        console.log("Por favor, introduce un número positivo o cero.");
        return;
    }

    console.log(`Iniciando cuenta regresiva desde ${numeroInicial}:`);

    for (let i = numeroInicial; i >= 0; i--) {
        console.log(i);
    }

    console.log("¡Cuenta regresiva finalizada!");
}

iniciarCuentaRegresiva();