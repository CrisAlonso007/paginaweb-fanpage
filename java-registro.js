document.getElementById("btnRegistro").onclick = function() {
    let user = document.getElementById("user").value;
    let pass = document.getElementById("pass").value;
    let mensaje = document.getElementById("mensaje");

    // Validar campos vacíos
    if (user.trim() === "" || pass.trim() === "") {
        mensaje.innerHTML = "Por favor, ingresa un usuario y contraseña.";
        mensaje.style.color = "red";
        return;
    }

    // Enviar los datos de registro al Servlet de Java
    fetch("http://localhost:3000/registro", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({ usuario: user, password: pass })
    })

    .then(response => response.text())
    .then(data => {
        if (data.trim() === "success") {
            mensaje.innerHTML = "¡Usuario registrado con éxito!";
            mensaje.style.color = "green";
            
            setTimeout(() => {
                window.location.assign("login.html"); 
            }, 1500);
        } else {
            // Muestra el error de Java (ej. "El nombre de usuario ya existe.")
            mensaje.innerHTML = data;
            mensaje.style.color = "red";
        }
    })
    .catch(error => {
        console.error("Error:", error);
        mensaje.innerHTML = "Error al conectar con el servidor.";
        mensaje.style.color = "red";
    });
};
