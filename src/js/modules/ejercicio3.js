let numeros = [1,2,3,4];
export function operaciones(){
    console.log("--------------INICIO EJERCICIO 3---------------------")
    let suma = 0;
    let multiplicacion = 1;
    for (let i=0; i<numeros.length; i++){
        suma += numeros[i];
        multiplicacion *= numeros [i];
       
    }
     console.log(`El resultado de la suma es ${suma}`);
     console.log(`El resultado de la multiplicación es ${multiplicacion}`);
}
