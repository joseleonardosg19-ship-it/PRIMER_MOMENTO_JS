
function validarAcceso() {

    const USUARIO_CORRECTO = "admin";
    const CONTRASENA_CORRECTA = "1234";

    let intentos = 0;

    while (intentos < 3) {

        let usuario = prompt("Ingrese su usuario:");
        let contrasena = prompt("Ingrese su contraseña:");

        if (usuario === USUARIO_CORRECTO && contrasena === CONTRASENA_CORRECTA) {
            console.log("¡Bienvenido al sistema!");
            break;
        } else {
            intentos++;

            if (intentos === 3) {
                console.log("Usuario bloqueado. Ha superado el número de intentos.");
            } else {
                console.log("Datos incorrectos. Intento " + intentos + " de 3.");
            }
        }
    }
}

validarAcceso();