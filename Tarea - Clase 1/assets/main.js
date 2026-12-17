const nombre = prompt("Ingrese su nombre:");
const nacimiento = prompt("Ingrese su año de nacimiento:");
const documento = prompt("Ingrese su número de documento:");
let edad = 2026 - parseInt(nacimiento);

alert(
  "Hola " +
    nombre +
    " : " +
    " Confirma que tu numero de documento es " +
    documento +
    " y tenes la edad de " +
    edad +
    " años. ",
);

prompt("Escriba 'Aceptar' para confirmar o 'Cancelar' para salir.");
