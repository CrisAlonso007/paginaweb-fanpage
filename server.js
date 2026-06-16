const express = require('express');
const mysql = require('mysql2');
const cors = require('cors');

const app = express();
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cors());

// Conexión a tu Base de Datos MySQL
const db = mysql.createConnection({
    host: 'localhost',
    user: 'root',
    password: 'valverde2005*', // ¡COMPLETAMENTE VACÍO, SIN ESPACIOS NI LETRAS!
    database: 'sistema_login_fanpage'
});


db.connect(err => {
    if (err) {
        console.error('Error al conectar a MySQL:', err);
    } else {
        console.log('¡Conectado con éxito a MySQL!');
    }
});

// Ruta para el REGISTRO
app.post('/registro', (req, res) => {
    const { usuario, password } = req.body;
    const sql = 'INSERT INTO usuarios (username, password) VALUES (?, ?)';
    db.query(sql, [usuario, password], (err, result) => {
        if (err) {
            return res.send('El nombre de usuario ya existe.');
        }
        res.send('success');
    });
});

// Ruta para el LOGIN
app.post('/login', (req, res) => {
    const { usuario, password } = req.body;
    const sql = 'SELECT * FROM usuarios WHERE username = ? AND password = ?';
    db.query(sql, [usuario, password], (err, results) => {
        if (err) return res.send('Error en el servidor.');
        if (results.length > 0) {
            res.send('success');
        } else {
            res.send('Usuario o contraseña incorrectos');
        }
    });
});

app.listen(3000, () => {
    console.log('Servidor corriendo en http://localhost:3000');
});
