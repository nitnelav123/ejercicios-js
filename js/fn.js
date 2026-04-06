// ─────────────────────────────────────
/* ejercicio1: Explorando Artisan
Al hacer click en el botón, mostrar un alert con el texto "¡Hola, mundo!". Es el primer ejercicio con onclick : el botón llama a
una función que vos definís en fn.js . Elegí el nombre que quieras. 
*/
// ─────────────────────────────────────

function saludar(){
    return alert('¡Hola, mundo!')
}

// ─────────────────────────────────────
/* ejercicio2: Saludo personalizado
El usuario escribe su nombre en un input. Al hacer click, mostrar en el párrafo "¡Hola, [nombre]!". Si el input está vacío, mostrar
"Por favor ingresá tu nombre."
*/
// ─────────────────────────────────────

function saludoUsuario(){
    let resultado= document.getElementById("nombre_id").value;
    
    if(resultado === ""){
       alert("Por favor ingresá tu nombre");
        }else{
            alert("¡Hola "+ resultado +"!");
            }
}

// ─────────────────────────────────────
/* ejercicio3: ¿Qué tipo de dato es?
El usuario escribe algo en un input. Al hacer click, mostrar el tipo de dato con typeof y si es un número válido usando isNaN() .
Ejemplo: "Tipo: string — Es un número válido" o "Tipo: string — No es un número".
*/
// ─────────────────────────────────────

function analizar(){
    let valor= document.getElementById("valor_id").value;
    let tipo= typeof valor;

    let esNumero= isNaN(valor) ? "No es un numero" : "Es un numero"

    document.getElementById("resultado_id").innerHTML= "tipo: " + tipo + " - " + esNumero;
}

// ─────────────────────────────────────
/* ejercicio 4: Resultado en consola
Al hacer click, calcular la operación 25 × 4 − 10 y mostrar el resultado usando 
console.log() . Abrí las DevTools con F12 →
pestaña Console para verlo. Además mostrá el resultado en el párrafo de la página. 
*/
// ─────────────────────────────────────

function calcularOperacion(){
    let resultado= 25 * 4 - 10;

    console.log("25 * 4 -10");
    console.log("El resultado es: "+resultado);
    document.getElementById("resultado_id").innerHTML="El resultado es: "+resultado;
    
}

// ─────────────────────────────────────
/* ejericio 5: Sumar dos números
Dos inputs numéricos y un botón. Mostrar la suma en el párrafo. Importante: convertir los valores con 
Number() antes de operar, si no la suma se convierte en concatenación de strings. 
Si algún campo está vacío, mostrar un mensaje de error.
*/
// ─────────────────────────────────────

function sumar(){
    let numero= document.getElementById("n1_id").value;
    let numero2= document.getElementById("n2_id").value;
    

    if(numero === "" || numero2 === ""){
        alert("Error: quedaron campos sin completar");
        }else{
            numero= Number(numero);
            numero2= Number(numero2);
            let resultado= numero + numero2;
            document.getElementById("resultado_id").innerHTML="El resultado es: "+resultado;
        }
}

// ─────────────────────────────────────
/* ejercicio 6: Restar con etiqueta de signo
Dos inputs y un botón. Mostrar la resta e indicar si el resultado es positivo, negativo o cero. Ejemplo de salida: "Resultado: -3
(negativo)" o "Resultado: 0 (cero)". 
*/
// ─────────────────────────────────────

function restar(){
    let numero= Number(document.getElementById("n1_id").value);
    let numero2= Number(document.getElementById("n2_id").value);
    let resultado= numero - numero2;

    if(resultado > 0){
       document.getElementById("resultado_id").innerHTML="Resultado: "+resultado+" (positivo)";
        }else if(resultado < 0){
            document.getElementById("resultado_id").innerHTML="Resultado: "+resultado+" (negativo)";
            }else{
                document.getElementById("resultado_id").innerHTML="Resultado: "+resultado+" (cero)";
                }
}   

// ─────────────────────────────────────
/* ejercicio 7: Multiplicar y mostrar en consola
Dos inputs y un botón. Mostrar el producto en el párrafo. Además, usar 5 líneas de 
console.log para imprimir la "tabla" del primer
número del 1 al 5 sin usar bucles. Ejemplo si n1 es 3: 3×1=3, 3×2=6, 3×3=9, 3×4=12, 3×5=15. 
*/
// ─────────────────────────────────────

function multiplicar(){
    let numero= Number(document.getElementById('n1_id').value);
    let numero2= Number(document.getElementById('n2_id').value);
    let resultado= numero * numero2;

    document.getElementById("resultado_id").innerHTML="El producto es: "+resultado;

    console.log("Tabla del numero "+numero);
    console.log(numero+"x1=" +numero*1);
    console.log(numero+"x2=" +numero*2);
    console.log(numero+"x3=" +numero*3);
    console.log(numero+"x4=" +numero*4);
    console.log(numero+"x5=" +numero*5);
}

// ─────────────────────────────────────
/* ejercicio 8: Dividir con control de error
Dos inputs y un botón. Si el divisor es 0, mostrar "Error: no se puede dividir por cero." Si no, mostrar el resultado con 2
decimales usando .toFixed(2) .
*/
// ─────────────────────────────────────

function dividir(){
    let numero= Number(document.getElementById("n1_id").value);
    let numero2= Number(document.getElementById("n2_id").value);
    let resultado= numero / numero2;

    if(numero2 == 0){
        alert("Error: no se puede dividir por cero");
        }else{
            document.getElementById("resultado_id").innerHTML="Resultado: "+resultado.toFixed(2);
            }
}

// ─────────────────────────────────────
/* ejercicio 9: Positivo, negativo o cero
Un input numérico y un botón. Indicar si el número ingresado es positivo, negativo o cero. */
// ─────────────────────────────────────

function clasificar(){
    let numero= Number(document.getElementById("num_id").value);

    if(numero > 0){
        document.getElementById("resultado_id").innerHTML="El numero ingresado es positivo.";
        }else if(numero < 0){
            document.getElementById("resultado_id").innerHTML="El numero ingresado es negativo.";
            }else{
                document.getElementById("resultado_id").innerHTML="El numero ingresado es cero.";
                }
}

// ─────────────────────────────────────
/* ejercicio 10:
Un input y un botón. Decir si el número es par o impar. Si el usuario ingresa un número con decimales, mostrar: "Ingresá un
número entero." */
// ─────────────────────────────────────

function verificarParidad(){
    let numero= Number(document.getElementById("num_id").value);

    if(Number.isInteger(numero)){
        if(numero % 2 == 0){
            document.getElementById("resultado_id").innerHTML="El resultado es par";
            }else{
                document.getElementById("resultado_id").innerHTML="El resultado es impar";
                }
    }else{
        alert("Ingresa un numero entero.");
    }
}

// ─────────────────────────────────────
/*ejercicio 11: Mayor de edad
Dos inputs: nombre y edad. Mostrar "[nombre] es mayor de edad." o "[nombre] es menor de edad, le faltan X años." Si la
edad es negativa o mayor a 120, mostrar un mensaje de error.
*/
// ─────────────────────────────────────

function verificarEdad(){
    let nombre= document.getElementById("nombre_id").value;
    let edad= Number(document.getElementById("edad_id").value);

    if(edad <= 0 || edad >= 120){
        alert("Error");
        }else if(edad >= 18){
            document.getElementById("resultado_id").innerHTML=""+nombre+" es mayor de edad";
            }else{
                document.getElementById("resultado_id").innerHTML=""+nombre+" es menor de edad. le faltan "+Number(18-edad)+" año/s.";
                }
}

// ─────────────────────────────────────
/*ejercicio 12: El mayor de dos numeros
Dos inputs y un botón. Mostrar cuál de los dos es mayor, o si son iguales. Ejemplo: "El mayor es: 15" o "Los dos números son
iguales."
*/
// ─────────────────────────────────────

function comparar(){
    let numero= Number(document.getElementById("n1_id").value);
    let numero2= Number(document.getElementById("n2_id").value);

    if(numero > numero2){
        document.getElementById("resultado_id").innerHTML="El mayor es: "+numero;
        }else if(numero2 > numero){
                document.getElementById("resultado_id").innerHTML="El mayor es: "+numero2;
            }
            else{
                document.getElementById("resultado_id").innerHTML="Los dos números son iguales.";
                }
}

// ─────────────────────────────────────
/*ejercicio 13: Área y perímetro de un rectángulo
Dos inputs: base y altura (ambos deben ser positivos). Calcular y mostrar el área (base × altura) y el perímetro (2 × (base +
altura)). Si algún valor es ≤ 0, mostrar error.
*/
// ─────────────────────────────────────

function calcularRectángulo(){
    let base= Number(document.getElementById("base_id").value);
    let altura= Number(document.getElementById("altura_id").value);
    
    if(base <= 0 || altura <= 0){
        alert('Error');
        }else{
            let area= base * altura;
            let perimetro= (2 * (base + altura));
            
            document.getElementById("resultado_id").innerHTML="El area del rectángulo es "+area+" y su perimetro "+perimetro;
        }

}

// ─────────────────────────────────────
/*ejercicio 14: Conversor de temperatura
Un input con temperatura en Celsius. Mostrar el equivalente en Fahrenheit ( C × 9/5 + 32 ) y en Kelvin ( C + 273.15 ), ambos
con 2 decimales. Si la temperatura es menor a −273.15°C, mostrar error (cero absoluto).
*/
// ─────────────────────────────────────

function convertir(){
    let celsius= parseFloat(document.getElementById("celsius_id").value);

    if(celsius < (-273.15)){
        alert("Error: cero absoluto");
        }else{
            let fahrenheit= (celsius * 9/5 + 32);
            let kelvin= (celsius + 273.15);
            let texto= "Celsius a Fahrenheit: "+fahrenheit.toFixed(2)+" | Celsius a Kelvin: "+kelvin.toFixed(2)+" ";
            document.getElementById("resultado_id").innerHTML= texto;
        }

}

// ─────────────────────────────────────
/*ejercicio 15: Calcular propina
Dos inputs: monto de la cuenta y porcentaje de propina (ej: 10, 15, 20). Mostrar el monto de la propina y el total a pagar, ambos
con 2 decimales. Si el porcentaje es negativo o mayor a 100, mostrar error.
*/
// ─────────────────────────────────────

function calcularPropina(){
    let monto= Number(document.getElementById("monto_id").value);
    let porcentaje= Number(document.getElementById("porcentaje_id").value);

    if(porcentaje < 0 || porcentaje > 100){
        alert("Error");
        }else{
            let propina= monto * porcentaje / 100
            let totalPagar= monto + propina;
            document.getElementById("resultado_id").innerHTML="El monto de la propina es de: "+propina.toFixed(2)+
                                                              "<br>"+
                                                              "El total a pagar es de: "+totalPagar.toFixed(2);
            }
}

// ─────────────────────────────────────
/*ejercicio 16: ¿El número está en el rango?
Tres inputs: mínimo, máximo y un número a evaluar. Indicar si el número está dentro del rango [min, max], es menor al mínimo o
es mayor al máximo. Validar también que el mínimo sea menor que el máximo.
*/
// ─────────────────────────────────────

function compararNumeros(){
    let minimo= Number(document.getElementById("min_id").value);
    let maximo= Number(document.getElementById("max_id").value);
    let numero= Number(document.getElementById("num_id").value);

    if(minimo >= maximo){
        alert("Error");
        }else if(numero < minimo){
            document.getElementById("resultado_id").innerHTML="El numero "+numero+" es menor que "+minimo;
            }
            else if(numero > maximo){
                document.getElementById("resultado_id").innerHTML="El numero "+numero+" es mayor que "+maximo;
                }else{
                    document.getElementById("resultado_id").innerHTML="El numero "+numero+" esta dentro del rango ["+minimo+","+maximo+"]";
                    }

}

// ─────────────────────────────────────
/*ejercicio 17: Calculadora con selección de operación
Dos inputs numéricos y un <select> con cuatro opciones: suma, resta, multiplicación, división. Al hacer click, ejecutar la
operación seleccionada. Controlar la división por cero.
*/
// ─────────────────────────────────────

function calculadora(){
    let numero= Number(document.getElementById("n1_id").value);
    let numero2= Number(document.getElementById("n2_id").value);
    let operacion= document.getElementById("operacion_id").value;

    switch(operacion){
        case "suma":
                let suma= numero + numero2;
                document.getElementById("resultado_id").innerHTML="El resultado es: "+suma;
        break;
        case "resta":
                let resta= numero - numero2;
                document.getElementById("resultado_id").innerHTML="El resultado es: "+resta;
        break;
        case "multiplicar":
                let multiplicar= numero * numero2;
                document.getElementById("resultado_id").innerHTML="El resultado es: "+multiplicar;
        break;
        case "division":
                if(numero2 === 0){
                    alert("Error");
                }else{
                    let division= numero / numero2;
                    document.getElementById("resultado_id").innerHTML="El resultado es: "+division.toFixed(2);
                }
        break;
    }
}

// ─────────────────────────────────────
/*ejercicio 18:
Dos inputs: precio y porcentaje de descuento. Mostrar el precio final y el monto ahorrado. Además mostrar una etiqueta según el
descuento: 0% → "Sin descuento", 1–30% → "Oferta", más de 30% → "¡Mega oferta!".
*/
// ─────────────────────────────────────

function aplicarDescuento(){
    let precio= Number(document.getElementById("precio_id").value);
    let descuento= Number(document.getElementById("descuento_id").value);

    let ahorrado= precio * descuento / 100; 
    let total= precio - ahorrado;
    document.getElementById("resultado_id").innerHTML="El precio final es: "+total+
                                                      "<br>"+
                                                      "El monto ahorrado es: "+ahorrado;

    if(descuento === 0){
        alert("Sin descuento");
        }else if(descuento >= 1 && descuento <= 30){
            alert("Oferta");
            }else{
                alert("¡Mega oferta!");
                }
}

// ─────────────────────────────────────
/*ejercicio 19:
Un input con un año. Determinar si es bisiesto. Un año es bisiesto si: es divisible por 4 y (no es divisible por 100 o sí es divisible por
400). Probá con 2000 (bisiesto), 1900 (no) y 2024 (bisiesto).
*/
// ─────────────────────────────────────

function verificarBisiesto(){
    let anio= Number(document.getElementById("anio_id").value);

    if(anio % 4 == 0 && (anio % 100 != 0 || anio % 400 == 0)){
        document.getElementById("resultado_id").innerHTML=" "+anio+" (bisiesto)";
    }else{
        document.getElementById("resultado_id").innerHTML=" "+anio+" (no es bisiesto)";
    }
}

// ─────────────────────────────────────
/*ejercicio 20:
Un input de precio y un checkbox "Incluir IVA (21%)". Si está marcado, mostrar el precio con IVA. Si no, mostrar el precio sin
cambios. Indicar claramente en el resultado si el IVA fue aplicado o no.
*/
// ─────────────────────────────────────

function calcularIVA(){
    let precio= Number(document.getElementById("precio_id").value);
    let conIVA= document.getElementById("conIva_id").checked;

    if(conIVA){
        let precioFinal= precio * 1.21;
        document.getElementById("resultado_id").innerHTML="El precio con IVA es: "+precioFinal;
        }else{
            let precioFinal= precio;
            document.getElementById("resultado_id").innerHTML="El precio sin cambios es: "+precioFinal;
        }
}

// ─────────────────────────────────────
/* ejercicio 21: Convertir segundos a horas, minutos y segundos
Un input con una cantidad de segundos (ej: 3725). Mostrar el equivalente en formato H horas, M minutos y S segundos. Si el
número es negativo, mostrar error. Probá con 3725 → debe dar 1h 2m 5s.
*/
// ─────────────────────────────────────

function convertirSegundos(){
    let cantidadSegundos = Number(document.getElementById("segundos_id").value);

    if(cantidadSegundos < 0){
        alert("Error");
        }else{
            let horas= Math.floor(cantidadSegundos / 3600);
            let minutos= Math.floor((cantidadSegundos % 3600) / 60);
            let segundos= Math.floor(cantidadSegundos % 60);
        
                document.getElementById("resultado_id").innerHTML=""+cantidadSegundos+" → "+horas+"h "+minutos+"m "+segundos+" s.";
        }
}

// ─────────────────────────────────────
/* ejercicio 22: Validar contraseña
Dos inputs de tipo password . Validar: que la contraseña tenga al menos 6 caracteres y que ambos campos coincidan. Mostrar
un mensaje claro y específico para cada caso de error.
*/
// ─────────────────────────────────────

function validar(){
    let password= document.getElementById("pass1_id").value;
    let password2= document.getElementById("pass2_id").value;

    if(password.length < 6 || password2.length < 6){
        document.getElementById("resultado_id").innerHTML="La contraseña tiene menos de 6 caracteres.";
        }else if(password != password2){
            document.getElementById("resultado_id").innerHTML="Las contraseñas no coinciden.";
            }else{
                 document.getElementById("resultado_id").innerHTML="Validacion exitosa.";
            }

    
       
}

// ─────────────────────────────────────
/* ejercicio 23: Evaluador de notas
Un input con una nota del 0 al 10. Mostrar la condición según estos rangos: 0–3 → Desaprobado · 4–5 → Recuperatorio · 6–7 → 
Aprobado · 8–9 → Muy bueno · 10 → Sobresaliente. Validar que la nota esté entre 0 y 10.
*/
// ─────────────────────────────────────

function evaluar(){
    let nota= Number(document.getElementById("nota_id").value);

    if(nota < 0 || nota > 10){
        alert("Error");
    }else if(nota <= 3){
        document.getElementById("resultado_id").innerHTML="Desaprobado";
    }else if(nota <= 5){
        document.getElementById("resultado_id").innerHTML="Recuperatorio";
    }else if(nota <= 7){
        document.getElementById("resultado_id").innerHTML="Aprobado";
    }else if(nota <= 9){
        document.getElementById("resultado_id").innerHTML="Muy bueno";
    }else{
        document.getElementById("resultado_id").innerHTML="Sobresaliente";
    }   
        
}

// ─────────────────────────────────────
/* ejercicio 24: Calcular el vuelto
Dos inputs: precio del producto y monto entregado. Si el monto es menor al precio, indicar cuánto falta. Si es igual: "Monto
exacto, sin vuelto." Si es mayor, mostrar el vuelto. Todos los montos con 2 decimales.
*/
// ─────────────────────────────────────

function calcularVuelto(){
    let precio= Number(document.getElementById("precio_id").value);
    let entregado= Number(document.getElementById("entregado_id").value);

    if(entregado < precio){
        document.getElementById("resultado_id").innerHTML="Te faltan "+(precio-entregado).toFixed(2);
        }else if(precio == entregado){
            document.getElementById("resultado_id").innerHTML="Monto exacto, sin vuelto";
            }else{
                document.getElementById("resultado_id").innerHTML="Vuelto: "+(entregado-precio).toFixed(2);
                }
}

// ─────────────────────────────────────
/* ejercicio 25: Mini calculadora completa
Calculadora con dos inputs, un <select> de operación (suma, resta, multiplicación, división, potencia) y dos botones: uno para
calcular y otro para limpiar. Validar campos vacíos. Controlar división por cero. Mostrar resultado con 2 decimales y también en
consola. El botón limpiar debe vaciar inputs y resultado.
*/
// ─────────────────────────────────────

function calcular(){
    let numero= document.getElementById("n1_id").value;
    let numero2= document.getElementById("n2_id").value;
    let operacion= document.getElementById("op_id").value;

    if(numero === "" || numero2 === ""){
        alert("Error: quedaron campos sin completar");
        return;
    }
    numero= Number(numero);
    numero2= Number(numero2);
    switch(operacion){
        case "suma":
                let suma= numero + numero2;
                document.getElementById("resultado_id").innerHTML="El resultado es: "+suma.toFixed(2);
                console.log("El resultado es: "+suma.toFixed(2));
        break;
        case "resta":
                let resta= numero - numero2;
                document.getElementById("resultado_id").innerHTML="El resultado es: "+resta.toFixed(2);
                console.log("El resultado es: "+resta.toFixed(2));
        break;
        case "multiplicar":
                let multiplicar= numero * numero2;
                document.getElementById("resultado_id").innerHTML="El resultado es: "+multiplicar.toFixed(2);
                console.log("El resultado es: "+multiplicar.toFixed(2));
        break;
        case "division":
                if(numero2 === 0){
                    alert("Error");
                }else{
                    let division= numero / numero2;
                    document.getElementById("resultado_id").innerHTML="El resultado es: "+division.toFixed(2);
                    console.log("El resultado es: "+division.toFixed(2));
                }
        break;
        case "potencia":
                let potencia= Math.pow(numero, numero2);
                document.getElementById("resultado_id").innerHTML="El resultado es: "+potencia.toFixed(2);
                console.log("El resultado es: "+potencia.toFixed(2));
        break;
    }

}

function limpiar(){
    document.getElementById("n1_id").value = "";
    document.getElementById("n2_id").value = "";
    document.getElementById("resultado_id").innerHTML = "";
}