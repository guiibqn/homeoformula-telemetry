const dgram = require('dgram');

const client = dgram.createSocket('udp4');
const name = "latencia_banco_dados";
const nameBuffer = Buffer.from(name, 'utf-8');

console.log("Simulador ligado! (Pressione Ctrl + C para parar)");


setInterval(() => {
    
    const randomLatency = (Math.random() * 550) + 50;

    const buffer = Buffer.alloc(11 + nameBuffer.length);
    buffer.writeUInt8(3, 0);                             
    buffer.writeDoubleLE(randomLatency, 1);              
    buffer.writeUInt16LE(nameBuffer.length, 9);          
    nameBuffer.copy(buffer, 11);                         

    client.send(buffer, 8125, 'localhost', (err) => {
        if (err) console.error("Erro:", err);
        else console.log(`Enviado -> ${name}: ${randomLatency.toFixed(2)} ms`);
    });

}, 2000);