// Solicitud de entrada de datos al usuario
window.alert("A continuación deberá ingresar 3 notas para calcular el promedio del alumno");

// Declaración de variables
var nota1 = parseFloat(prompt("Ingrese Nota 1"));
var nota2 = parseFloat(prompt("Ingrese Nota 2"));
var nota3 = parseFloat(prompt("Ingrese Nota 3"));

// Validación: verificar que las notas sean números y estén en el rango correcto
if (
    isNaN(nota1) || isNaN(nota2) || isNaN(nota3) ||
    nota1 < 1 || nota1 > 7 ||
    nota2 < 1 || nota2 > 7 ||
    nota3 < 1 || nota3 > 7
) {

    document.write("❌ Las notas deben ser números entre 1.0 y 7.0");

} else {

    // Cálculo del promedio
    var promedio = (nota1 + nota2 + nota3) / 3;

    // Condicionales según el promedio
    if (promedio >= 6.0) {
        document.write("🔥 Excelente! Tienes promedio " + promedio.toFixed(2));
    } else if (promedio >= 5.0) {
        document.write("🙂 Tienes promedio " + promedio.toFixed(2) + "<br>Sigue adelante, puedes mejorar");
    } else if (promedio >= 4.0) {
        document.write("⚠️ Tienes promedio " + promedio.toFixed(2) + "<br>Debes esforzarte más");
    } else {
        document.write("❌ Has reprobado con promedio " + promedio.toFixed(2) + "<br>Continúa intentándolo");
    }

}
