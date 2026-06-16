const menuHTML = `
    <nav class="nav">
        <div class="menu-links">
            <img src="Imagenes/Iconos/navbar-icon.png" alt="Logo" class="logo-nav">
            <ul>
                <li><a href="index.html">Inicio</a></li>
                <li><a href="historia-seccion.html">Historia</a></li>
                <li><a href="index.html#personajes">Personajes</a></li>
                <li><a href="index.html#linksagas">Sagas</a></li>    
            </ul>
        </div>
        <div class="login-link">
            <a href="login.html">Cerrar Sesión</a>
        </div>
    </nav>
`;

const navPlaceholder = document.getElementById("nav-placeholder");
if(navPlaceholder) {
    navPlaceholder.innerHTML = menuHTML;
}