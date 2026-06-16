document.getElementById("btnEntrar").onclick = function() {
    let user = document.getElementById("user").value;
    let pass = document.getElementById("pass").value;
    let mensaje = document.getElementById("mensaje");

    // 1. Validar campos vacíos en el navegador
    if (user.trim() === "" || pass.trim() === "") {
        mensaje.innerHTML = "Por favor, llena todos los campos.";
        mensaje.style.color = "red";
        return;
    }

    // 2. Petición al servidor Node.js en formato JSON
    fetch("http://localhost:3000/login", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({ usuario: user, password: pass })
    })
    .then(response => response.text())
    .then(data => {
        // 3. Si el servidor responde con éxito, redirigir
        if (data.trim() === "success") {
            mensaje.innerHTML = "Acceso Concedido";
            mensaje.style.color = "green";
            
            // Redirección directa usando la ruta relativa del archivo
            setTimeout(() => {
                window.location.assign("index.html");
            }, 1000);
        } else {
            // Muestra el mensaje de error del servidor ("Usuario o contraseña incorrectos")
            mensaje.innerHTML = data;
            mensaje.style.color = "red";
        }
    })
    .catch(error => {
        console.error("Error:", error);
        mensaje.innerHTML = "Error de conexión con el servidor.";
        mensaje.style.color = "red";
    });
};
