document.querySelectorAll('.chapter-item').forEach(item => {
    item.addEventListener('click', function(e) {
        e.preventDefault();

        document.querySelectorAll('.chapter-item').forEach(el => el.classList.remove('active'));
        this.classList.add('active');

        const id = this.getAttribute('data-cap');
        const info = historias[id];

        if (info) {
            document.getElementById('titulo').innerText = info.titulo;
            document.getElementById('descripcion').innerText = info.texto;
            document.getElementById('imagen-principal').src = info.imagen;
        }
    });
});

document.addEventListener("DOMContentLoaded", () => {
    const primerCapitulo = document.querySelector('[data-cap="cap1"]');
    if (primerCapitulo) primerCapitulo.click();
});
