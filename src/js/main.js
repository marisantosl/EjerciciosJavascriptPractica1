import { printOutString } from "./modules/ejercicio1.js";
import { multiplicacion } from "./modules/ejercicio2.js";
import { operaciones } from "./modules/ejercicio3.js";
import { iguales } from "./modules/ejercicio4.js";
import { imprimirPeople, eliminarDani, eliminarJuan, inicioLuis, printMaria, indexMaria, printPeople} from './modules/ejercicio5.js';
import { burbuja } from "./modules/ejercicio6.js";
import { startSnow } from './modules/copos.js';


printOutString(); 
multiplicacion();
operaciones();
iguales();
console.log("--------------INICIO EJERCICIO 4---------------------")
console.log("La materia que se repite es: "+iguales());
imprimirPeople();
eliminarDani();
eliminarJuan();
inicioLuis();
printMaria();
indexMaria();
printPeople();
burbuja();
startSnow();

