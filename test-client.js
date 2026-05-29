const TelemetryClient = require('./telemetry-client');

// Cria uma instância do cliente de telemetria apontando para o agente local
const client = new TelemetryClient('localhost', 8125);
const metricName = "latencia_api_usuarios";

console.log("Teste do TelemetryClient iniciado! (Pressione Ctrl + C para parar)");

// Envia uma métrica simulada a cada 2 segundos
setInterval(() => {
    // Gera uma latência aleatória entre 50 e 600 ms
    const randomLatency = (Math.random() * 550) + 50;
    
    // Utiliza o método sendMetric da classe TelemetryClient para enviar o dado
    client.sendMetric(metricName, randomLatency);
    
    console.log(`[TelemetryClient] Enviado -> ${metricName}: ${randomLatency.toFixed(2)} ms`);
}, 2000);

// Tratamento para fechar o socket graciosamente ao encerrar o script
process.on('SIGINT', () => {
    console.log("\nEncerrando teste e fechando conexão...");
    client.close();
    process.exit(0);
});
