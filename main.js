//usuario y contraseña
const USUARIO_CORRECTO = "Margara123";
const CLAVE_CORRECTA = "Leyendo2025";

//lógica
function validarAcceso() {
  let intentos = 3; 

  //ciclo
  while (intentos > 0) {
    const usuarioIngr = prompt(`Ingrese su usuario:`);
    const claveIngr = prompt(`Ingrese su contraseña:`);
   
    if (usuarioIngr === USUARIO_CORRECTO && claveIngr === CLAVE_CORRECTA) {
      console.log("¡Bienvenido a nuestra Biblioteca!");
      break;
    } else {
      intentos--;
      if (intentos > 0) {
        console.log(`Credenciales incorrectas. Haz intentado ${3 - intentos } de 3.`);
        
      } else {
        console.log("Se Ha superado el número de intentos. Usuario bloqueado \n Comuniquese con el administrador");
      }
    }
    
  }
}


validarAcceso();