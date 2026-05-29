const dgram = require('dgram');

class TelemetryClient {
  /**
   * @param {string} host Host do Agente de Telemetria
   * @param {number} port Porta UDP do Agente de Telemetria
   */
  constructor(host = 'localhost', port = 8125) {
    this.host = host;
    this.port = port;
    this.client = dgram.createSocket('udp4');
  }

  /**
   * Envia uma métrica para o Agente via UDP.
   * 
   * @param {string} name O nome da métrica (ex: 'latencia_banco_dados')
   * @param {number} value O valor numérico da métrica (ex: tempo em ms)
   */
  sendMetric(name, value) {
    const nameBuffer = Buffer.from(name, 'utf-8');
    // Tamanho do buffer: 1 byte (código) + 8 bytes (double) + 2 bytes (tamanho string) + tamanho da string
    const buffer = Buffer.alloc(11 + nameBuffer.length);
    
    buffer.writeUInt8(3, 0); // 3 = Código/Tipo da métrica (Double)
    buffer.writeDoubleLE(value, 1);              
    buffer.writeUInt16LE(nameBuffer.length, 9);          
    nameBuffer.copy(buffer, 11);                         

    this.client.send(buffer, this.port, this.host, (err) => {
        if (err) {
            console.error("[TelemetryClient] Erro ao enviar pacote UDP:", err);
        }
    });
  }

  /**
   * Encerra a conexão do socket (útil para desligamento gracioso da API)
   */
  close() {
    this.client.close();
  }
}

module.exports = TelemetryClient;
