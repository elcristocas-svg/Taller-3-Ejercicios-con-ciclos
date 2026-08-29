// Ejercicio 1
{
    let N = parseInt(prompt("Ejercicio 1: Suma de N Números Naturales\n\nIngresa el número límite (N):"));

    if (!isNaN(N) && N > 0) {
        let suma = 0;
        for (let i = 1; i <= N; i++) {
            suma += i;
        }
        alert(`Ejercicio 1: Suma de N Números Naturales\n\nLa suma de los primeros ${N} números es: ${suma}`);
    } else {
        alert("Ejercicio 1: Suma de N Números Naturales\n\nNúmero ingresado no válido.");
    }
}

// Ejercicio 2
{
    let nombre = prompt("Ejercicio 2: Promedio de Estudiante\n\nIngresa el nombre del estudiante:");
    let N = parseInt(prompt("Ejercicio 2: Promedio de Estudiante\n\n¿Cuántas notas vas a registrar?:"));

    if (!isNaN(N) && N > 0) {
        let sumaNotas = 0;
        for (let i = 1; i <= N; i++) {
            let nota = parseFloat(prompt(`Ejercicio 2: Promedio de Estudiante\n\nIngresa la nota ${i}:`));
            while (isNaN(nota)) {
                nota = parseFloat(prompt(`Ejercicio 2: Promedio de Estudiante\n\nIngresa un valor válido para la nota ${i}:`));
            }
            sumaNotas += nota;
        }
        let promedio = sumaNotas / N;
        let estado = promedio >= 3.0 ? "Aprobó" : "Reprobó";
        alert(`Ejercicio 2: Promedio de Estudiante\n\nEstudiante: ${nombre}\nPromedio: ${promedio.toFixed(2)}\nEstado: ${estado}`);
    } else {
        alert("Ejercicio 2: Promedio de Estudiante\n\nCantidad de notas no válida.");
    }
}

// Ejercicio 3
{
    let contador = 0;
    let suma = 0;

    while (true) {
        let entrada = prompt("Ejercicio 3: Suma de Números hasta FIN\n\nIngresa un número entero (o 'FIN' para terminar):");
        if (entrada !== null && entrada.trim().toUpperCase() === "FIN") break;

        let numero = parseInt(entrada);
        if (!isNaN(numero)) {
            suma += numero;
            contador++;
        } else {
            alert("Ejercicio 3: Suma de Números hasta FIN\n\nEntrada no válida.");
        }
    }
    alert(`Ejercicio 3: Suma de Números hasta FIN\n\nCantidad de números ingresados: ${contador}\nSuma total: ${suma}`);
}

// Ejercicio 4
{
    let numero = parseInt(prompt("Ejercicio 4: Tabla de Multiplicar hasta el 30\n\nIngresa el número base:"));

    if (!isNaN(numero)) {
        let resultado = `Ejercicio 4: Tabla del ${numero} (hasta el 30)\n\n`;
        for (let i = 1; i <= 30; i++) {
            resultado += `${numero} x ${i} = ${numero * i}\n`;
        }
        alert(resultado);
    } else {
        alert("Ejercicio 4: Tabla de Multiplicar hasta el 30\n\nNúmero no válido.");
    }
}

// Ejercicio 5
{
    let numero = parseInt(prompt("Ejercicio 5: Tabla de Multiplicar Descendente\n\nIngresa el número base:"));
    let inicio = parseInt(prompt("Ejercicio 5: Tabla de Multiplicar Descendente\n\n¿Desde qué número empieza a multiplicar hacia abajo?:"));

    if (!isNaN(numero) && !isNaN(inicio) && inicio >= 1) {
        let resultado = `Ejercicio 5: Tabla del ${numero} (Descendente)\n\n`;
        for (let i = inicio; i >= 1; i--) {
            resultado += `${numero} x ${i} = ${numero * i}\n`;
        }
        alert(resultado);
    } else {
        alert("Ejercicio 5: Tabla de Multiplicar Descendente\n\nValores ingresados no válidos.");
    }
}

// Ejercicio 6
{
    let paso = parseInt(prompt("Ejercicio 6: Conteo del 1 al 30 por Intervalos\n\nIngresa el intervalo (Ej: 2, 3, 5):"));

    if (!isNaN(paso) && paso > 0) {
        let resultado = `Ejercicio 6: Conteo 1 al 30 (Intervalo ${paso})\n\n`;
        for (let i = 1; i <= 30; i += paso) {
            resultado += `${i} `;
        }
        alert(resultado);
    } else {
        alert("Ejercicio 6: Conteo del 1 al 30 por Intervalos\n\nIntervalo no válido.");
    }
}

// Ejercicio 7
{
    let paso = parseInt(prompt("Ejercicio 7: Conteo Regresivo del 30 al 1 por Intervalos\n\nIngresa el intervalo (Ej: 2, 3, 5):"));

    if (!isNaN(paso) && paso > 0) {
        let resultado = `Ejercicio 7: Conteo 30 al 1 (Intervalo ${paso})\n\n`;
        for (let i = 30; i >= 1; i -= paso) {
            resultado += `${i} `;
        }
        alert(resultado);
    } else {
        alert("Ejercicio 7: Conteo Regresivo del 30 al 1 por Intervalos\n\nIntervalo no válido.");
    }
}


//Ejercicios con estructuras repetitivas con condicionales
// Ejercicio 8
{
    let mayores = 0;
    let menores = 0;

    for (let i = 1; i <= 10; i++) {
        let edad = parseInt(prompt(`Ejercicio 8: Clasificación de Edades\n\nEstudiante ${i} de 10. Ingresa la edad:`));
        while (isNaN(edad) || edad < 0) {
            edad = parseInt(prompt(`Ejercicio 8: Clasificación de Edades\n\nEdad no válida. Ingresa la edad del estudiante ${i}:`));
        }
        if (edad >= 18) mayores++;
        else menores++;
    }
    alert(`Ejercicio 8: Clasificación de Edades\n\nMayores de edad (>=18): ${mayores}\nMenores de edad (<18): ${menores}`);
}

// Ejercicio 9
{
    const secreto = Math.floor(Math.random() * 10) + 1;
    let acerto = false;

    alert("Ejercicio 9: Juego de Adivinanza con Math.random()\n\nTienes 3 intentos para adivinar un número del 1 al 10.");

    for (let intento = 1; intento <= 3; intento++) {
        let num = parseInt(prompt(`Ejercicio 9: Juego de Adivinanza\n\nIntento ${intento} de 3. Ingresa tu número:`));
        
        if (num === secreto) {
            alert(`Ejercicio 9: Juego de Adivinanza\n\n¡Correcto! Acertaste el número ${secreto}. 🎉`);
            acerto = true;
            break;
        } else if (intento < 3) {
            let pista = num < secreto ? "mayor" : "menor";
            alert(`Ejercicio 9: Juego de Adivinanza\n\nIncorrecto. El número es ${pista} que ${num}.`);
        }
    }

    if (!acerto) {
        alert(`Ejercicio 9: Juego de Adivinanza\n\nAgotaste tus intentos. El número era ${secreto}.`);
    }
}