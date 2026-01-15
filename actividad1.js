console.log("js desde archivo externo");
var nombre="Ana";
console.log("Hola " + nombre);
let edad=30;
console.log("Edad: " + edad);
const ciudad="Madrid";
console.log("Ciudad: " + ciudad);
//ciudad="Barcelona"; // Esto generará un error porque 'ciudad' es una constante
edad=31;
console.log("Nueva Edad: " + edad);
if(edad > 30){
    let edad=15;
    console.log("dentro" +edad);
}
console.log("fuera" +edad);