let arr = ["This", "is", "a", "sentence."];
function printOutString() {
  console.log(arr.join(" "));
}
printOutString();


let number = [1, 2, 4, 5];
function multiplicacion(){
    let resultado = [];
    for (let i=0; i < number.length; i++){
        resultado.push(number[i] * 2);
        
    }
    console.log(resultado);
}
multiplicacion();

let numeros = [1,2,3,4];
function operaciones(){
    let suma = 0;
    let multiplicacion = 1;
    for (i=0; i<numeros.length; i++){
        suma += numeros[i];
        multiplicacion *= numeros [i];
       
    }
     console.log(`El resultado de la suma es ${suma}`);
     console.log(`El resultado de la multiplicación es ${multiplicacion}`);
}
operaciones();