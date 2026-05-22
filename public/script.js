const socket = io();

const loginScreen = document.getElementById('login-screen');
const chatScreen = document.getElementById('chat-screen');
const joinBtn = document.getElementById('join-btn');
const usernameInput = document.getElementById('username');
const form = document.getElementById('form');
const input = document.getElementById('input');
const messages = document.getElementById('messages');

let myUsername = '';

// Entrar al chat
joinBtn.addEventListener('click', () => {
    if (usernameInput.value.trim() !== '') {
        myUsername = usernameInput.value.trim();
        
        loginScreen.style.display = 'none';
        chatScreen.style.display = 'flex';
        input.focus();
    }
});

// Enviar mensaje
form.addEventListener('submit', (e) => {
    e.preventDefault();
    if (input.value.trim() !== '') {
        const msgData = {
            text: input.value,
            user: myUsername
        };
        
        socket.emit('chat message', msgData);
        input.value = '';
    }
});

// Recibir mensaje y renderizar de forma segura
socket.on('chat message', (data) => {
    const item = document.createElement('li');
    
    const nameSpan = document.createElement('span');
    nameSpan.textContent = data.user + ':';
    nameSpan.style.color = data.color; // Aplicamos el color que nos mandó el servidor
    nameSpan.className = 'username-bold';

    // Inserción segura (Previene inyección de código)
    item.appendChild(nameSpan);
    item.appendChild(document.createTextNode(' ' + data.text));
    
    messages.appendChild(item);
    messages.scrollTop = messages.scrollHeight;
});