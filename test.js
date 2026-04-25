const dgram = require('dgram');

const client = dgram.createSocket('udp4');
const name = "latencia_banco_dados";
const nameBuffer = Buffer.from(name, 'utf-8');
const buffer = Buffer.alloc(11 + nameBuffer.length);

buffer.writeUInt8(3, 0);               // Tipo 3 (Timer)
buffer.writeDoubleLE(500.5, 1);        // Valor (245.5 ms)
buffer.writeUInt16LE(nameBuffer.length, 9); // Tamanho do nome
nameBuffer.copy(buffer, 11);           // Escreve o nome no final

client.send(buffer, 8125, 'localhost', (err) => {
    console.log("Pacote enviado!");
    client.close();
});