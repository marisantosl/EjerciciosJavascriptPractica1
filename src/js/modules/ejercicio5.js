export let people = ["Maria", "Dani", "Luis", "Juan", "Camila"];
//Escribe un comando que imprima a todas las personas de la lista.
export function imprimirPeople() {
  console.log("--------------INICIO EJERCICIO 5---------------------")
  console.log(people.join(", "));
}

//Escribe el comando para eliminar a "Dani" del arreglo.
export function eliminarDani(){
    people.splice(1,1)
    console.log(people.join(", "));
}


//Escribe el comando para eliminar a "Juan" del arreglo.
export function eliminarJuan(){
    people.splice(2,1)
    console.log(people.join(", "));
}

//Escribe el comando para mover a "Luis" al inicio del arreglo.
export function inicioLuis(){
    let guardarLuis=people.splice(1,1)
    people.unshift(guardarLuis);
    console.log(people.join(", "));
}

//Escribe el comando para agregar tu nombre al final del arreglo.
people.push("Mari Paz");
console.log(people.join(", "));
//Usando un ciclo, recorre este arreglo y después de hacer console.log("Maria"), sal del ciclo.
export function printMaria() {
    for (let i = 0; i < people.length; i++) {
        if (people[i] === "Maria") {
            console.log(people[i]);
            break;
        }
    }
}
//Escribe el comando que te dé el index (posición) donde se encuentra "Maria".
export function indexMaria() {
    for (let i = 0; i < people.length; i++) {
        if (people[i] === "Maria") {
            console.log(i);
            break;
        }
    }
}

// función que imprime todas las personas (se asume que ya hay 4 al final)
export function printPeople() {
    console.log(people.join(", "));
}