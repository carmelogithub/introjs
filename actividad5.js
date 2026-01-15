console.log("Manejo de listas");
asignaturas = ["Matemáticas", "Física", "Química", "Inglés", "Programación"];
console.log("Tenemos "+asignaturas.length+" asignaturas.");
console.log(asignaturas);
document.write(asignaturas);
for (let i = 0; i < asignaturas.length; i++) {
    document.write("<p>Asignatura "+(i+1)+": "+asignaturas[i]+"</p>");
}

function saludar(){
    window.alert("¡Hola a todos!");
}

//saludar();//invocar a una función