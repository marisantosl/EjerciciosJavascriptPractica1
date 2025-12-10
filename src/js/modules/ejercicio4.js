//Crea un programa que recorra los 2 arreglos; si hay cursos que se repiten (cursos en común), imprímelos en la consola.
let student1Courses = ['Math', 'English', 'Programming'];
let student2Courses = ['Geography', 'Spanish', 'Programming'];
export function iguales() {
  return student1Courses.filter(m => student2Courses.includes(m));
}


