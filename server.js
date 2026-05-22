const express = require('express');
const http = require('http');
const { Server } = require('socket.io');

const app = express();
const server = http.createServer(app);
const io = new Server(server);

// Servir archivos estáticos
app.use(express.static('public'));

// Paleta de 8 colores sobrios y oscuros para que contrasten en fondo blanco
const colores = [
    '#005A9E', // Azul Windows
    '#107C10', // Verde oscuro
    '#A4262C', // Rojo oscuro
    '#5C2D91', // Morado
    '#D83B01', // Naranja oscuro
    '#008272', // Verde azulado
    '#8A2BE2', // Violeta
    '#4C4A48'  // Gris oscuro
];

let contadorUsuarios = 0;

io.on('connection', (socket) => {
    // Asignar el color correspondiente según el orden de conexión (0 al 7 y se repite)
    socket.colorAsignado = colores[contadorUsuarios % 8];
    contadorUsuarios++;

// Escuchar mensajes
    socket.on('chat message', (data) => {
        
        // Validación de seguridad en el servidor: truncar a 200 caracteres
        let textoSeguro = data.text;
        if (textoSeguro.length > 300) {
            textoSeguro = textoSeguro.substring(0, 300);
        }

        // Retransmitir a todos, adjuntando el color asignado
        io.emit('chat message', {
            user: data.user,
            text: textoSeguro,
            color: socket.colorAsignado
        });
    });
});

// Escuchar en todas las interfaces para red local
const PORT = 3000;
server.listen(PORT, '0.0.0.0', () => {
    console.log(`Servidor activo y accesible en el puerto ${PORT}`);
});