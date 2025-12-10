
let numbersSort =[3, 6, 12, 5, 100, 1];
export function burbuja(){
    console.log("--------------INICIO EJERCICIO 6---------------------")
    for (let i=0; i<numbersSort.length; i++){
        for (let j=0; j<numbersSort.length-1; j++){
            if (numbersSort[j] > numbersSort [j+1]){
                let numeroGuardar = numbersSort[j];
                numbersSort[j] = numbersSort[j+1];
                numbersSort[j+1] = numeroGuardar;
                
            }
        }
    }console.log(numbersSort);
}
