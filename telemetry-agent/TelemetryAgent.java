import java.net.DatagramPacket;
import java.net.DatagramSocket;
import java.nio.ByteBuffer;
import java.nio.ByteOrder;
import java.net.URI;
import java.net.http.HttpClient;
import java.net.http.HttpRequest;
import java.net.http.HttpResponse;

public class TelemetryAgent {
    
    // Configurações do InfluxDB (Idênticas ao que colocamos no docker-compose)
    private static final String INFLUX_URL = "http://localhost:8086/api/v2/write?org=homeoformula&bucket=telemetry_bucket&precision=ms";
    private static final String INFLUX_TOKEN = "Token meu-token-super-secreto-123";
    private static final HttpClient httpClient = HttpClient.newHttpClient();

    public static void main(String[] args) {
        try (DatagramSocket socket = new DatagramSocket(8125)) {
            byte[] receiveBuffer = new byte[1024];
            
            System.out.println("🚀 Agente Java ouvindo métricas e conectado ao InfluxDB...");

            while (true) {
                DatagramPacket packet = new DatagramPacket(receiveBuffer, receiveBuffer.length);
                socket.receive(packet);

                if (packet.getLength() < 11) continue;

                ByteBuffer bb = ByteBuffer.wrap(packet.getData(), 0, packet.getLength());
                bb.order(ByteOrder.LITTLE_ENDIAN); 

                byte type = bb.get();
                double value = bb.getDouble();
                short nameLen = bb.getShort();

                byte[] nameBytes = new byte[nameLen];
                bb.get(nameBytes);
                String name = new String(nameBytes, "UTF-8");

                System.out.printf("Recebido via UDP -> %s: %.2f%n", name, value);

                // Envia para o banco de dados sem travar o recebimento (Assíncrono)
                salvarNoBanco(name, type, value);
            }
        } catch (Exception e) {
            e.printStackTrace();
        }
    }

    private static void salvarNoBanco(String name, byte type, double value) {
        try {
            // O InfluxDB usa um formato de texto chamado "Line Protocol"
            // Fica assim: telemetria,nome=latencia_banco_dados,tipo=3 valor=245.5
            String lineProtocol = String.format(java.util.Locale.US, "telemetria,nome=%s,tipo=%d valor=%f", name, type, value);

            HttpRequest request = HttpRequest.newBuilder()
                    .uri(URI.create(INFLUX_URL))
                    .header("Authorization", INFLUX_TOKEN)
                    .header("Content-Type", "text/plain; charset=utf-8")
                    .POST(HttpRequest.BodyPublishers.ofString(lineProtocol))
                    .build();

            // sendAsync = Envia e não fica esperando a resposta (alta performance)
            httpClient.sendAsync(request, HttpResponse.BodyHandlers.ofString())
                    .thenAccept(response -> {
                        if (response.statusCode() != 204) {
                            System.out.println("❌ Erro ao salvar no banco: " + response.body());
                        }
                    });
        } catch (Exception e) {
            System.out.println("Erro de conexão: " + e.getMessage());
        }
    }
}