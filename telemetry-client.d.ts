/**
 * Cliente UDP para enviar métricas assíncronas para o Agente de Telemetria.
 */
declare class TelemetryClient {
    /**
     * O host do Agente Java de Telemetria (ex: 'localhost' ou um IP)
     */
    host: string;

    /**
     * A porta UDP do Agente de Telemetria (ex: 8125)
     */
    port: number;

    /**
     * @param host Host do Agente de Telemetria (padrão: 'localhost')
     * @param port Porta UDP do Agente de Telemetria (padrão: 8125)
     */
    constructor(host?: string, port?: number);

    /**
     * Envia uma métrica para o Agente via UDP.
     * 
     * @param name O nome da métrica (ex: 'latencia_banco_dados')
     * @param value O valor numérico da métrica (ex: tempo em ms)
     */
    sendMetric(name: string, value: number): void;

    /**
     * Encerra a conexão do socket de forma graciosa.
     */
    close(): void;
}

export = TelemetryClient;
