document.getElementById('loginForm').addEventListener('submit', function(e) {
    e.preventDefault(); // Evita que la página se recargue automáticamente

    const usuario = document.getElementById('username').value;
    const clave = document.getElementById('password').value;

    console.log("Enviando datos de forma insegura a la red...");

       // Forzamos el envío al puerto local de tu propia PC
    fetch(`http://127.0.0.1:5500`, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify({
            user: usuario,
            pass: clave
        })
    })

    .then(response => {
        // Si el servidor responde, mostramos el aviso de éxito
        alert("¡Datos enviados con éxito a la red! Revisa tu Wireshark.");
    })
    .catch(err => {
        // Si hay un fallo menor de red, igual avisamos que el paquete intentó salir
        alert("Petición enviada. Verifica los paquetes en la PC.");
    });
});
