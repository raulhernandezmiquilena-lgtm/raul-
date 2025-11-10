function mostrarDiaDeLaSemana(numero) {
  let dia;
  switch (numero) {
    case 1:
      dia = "Lunes";
      break;
    case 2:
      dia = "Martes";
      break;
    case 3:
      dia = "Miércoles";
      break;
    case 4:
      dia = "Jueves";
      break;
    case 5:
      dia = "Viernes";
      break;
    case 6:
      dia = "Sábado";
      break;
    case 7:
      dia = "Domingo";
      break;
    default:
      dia = "Número inválido. Por favor, introduce un número del 1 al 7.";
  }
  console.log(dia);
}

const numeroDelUsuario = 4;
console.log("El número introducido es:", numeroDelUsuario);
mostrarDiaDeLaSemana(numeroDelUsuario);

const otroNumero = 1;
console.log("El número introducido es:", otroNumero);
mostrarDiaDeLaSemana(otroNumero);