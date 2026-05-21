# 📊 HomeoFormula Telemetry (Fase 1: Infraestrutura & Agente)

Sistema de observabilidade e telemetria distribuída para monitoramento de latência e saúde de rotas. Atualmente a arquitetura foi validada via Sockets UDP utilizando um simulador de carga (Mock), preparando o terreno para a integração futura com a API principal em NestJS.

## 💻 Tecnologias Usadas
- **Java 17+** (Agente Receptor UDP / `DatagramSocket`)
- **Node.js** (Simulador de Carga / Mock Client)
- **InfluxDB** (Banco de dados de Séries Temporais)
- **Grafana** (Dashboards e Visualização de Dados)
- **Docker & Docker Compose** (Containerização da infraestrutura)

## ✨ Principais Funcionalidades
- **Recepção Assíncrona via UDP:** O Agente Java escuta métricas sem onerar a rede (sem necessidade de handshakes, diferente do TCP).
- **Decodificação Binária:** Leitura e tradução de payloads customizados em formato *Little-Endian*.
- **Persistência Não-Bloqueante:** Envio de dados em tempo real para o InfluxDB usando o cliente HTTP assíncrono nativo do Java.
- **Simulador de Tráfego:** Script Node.js integrado que atua como "dublê" (Mock) da API real, gerando latências aleatórias para testes do gráfico.
- **Dashboard Automatizado:** Leitura de métricas via linguagem Flux e plotagem de gráficos de linha no Grafana com atualização a cada 5 segundos.

## ⚙️ Processo de Desenvolvimento
Como a API principal em NestJS ainda está em fase de construção, adotamos uma estratégia de **desacoplamento e desenvolvimento guiado por testes/mocks**. Utilizamos o Docker para isolar o InfluxDB e o Grafana. Para construir a ponte, optamos por um Agente em Java focado em Sockets UDP, garantindo alta performance de recepção. Para validar se toda a cadeia funcionava (Node -> Java -> InfluxDB -> Grafana), criamos um Mock em Node.js simulando o comportamento futuro da API, o que nos permitiu construir e testar 100% da infraestrutura de observabilidade de forma independente.

## 🧠 O que aprendemos até aqui
Neste projeto, aprofundamos nossos conhecimentos em arquitetura distribuída, especificamente em:
- Como manipular comunicação de baixo nível na rede utilizando Sockets UDP (`DatagramSocket`).
- Leitura e conversão de pacotes de bytes (`ByteBuffer`), lidando com as armadilhas de arquiteturas diferentes (como a ordem *Little-Endian*).
- Conexão e integração de código Java com bancos de dados de série temporal (InfluxDB) usando `HttpClient` de forma assíncrona.
- Criação de visualizações profissionais (Time Series) no Grafana.

## 🛠️ Como pode ser melhorado (Próximos Passos)
- Transformar a lógica do Mock (montagem do buffer binário) em um Interceptor/Service dentro da aplicação real em NestJS.
- Expandir o Dashboard do Grafana para rastrear múltiplas métricas simultâneas (ex: tempo de requisição ao banco de dados vs. processamento da rota).
- Realizar testes de estresse de alto volume no Agente Java para analisar gargalos.

## 🚀 Como Rodar o Projeto

**Pré-requisitos:** Docker Desktop, Java (JDK) e Node.js instalados na máquina.

1. Clone o repositório:
`git clone https://github.com/guiibqn/homeoformula-telemetry.git`

2. Suba a infraestrutura de banco de dados e painel (na pasta raiz):
`docker compose up -d`

3. Compile e rode o Agente Receptor Java:
```bash
cd telemetry-agent
javac TelemetryAgent.java
java TelemetryAgent
```
4. Em um novo terminal na pasta raiz, ligue o Simulador de Carga (Mock):
`node test.js`

5. Acesse o painel de monitoramento:
Abra o navegador em `http://localhost:3001` (Usuário: `admin` | Senha: `adminpassword`).

## 🎥 Preview Visual

**Gráfico de Latência Atualizado em Tempo Real:**

Abaixo, a imagem obtida do dashboard do Grafana, exibindo a oscilação de latência simulada pelo Mock rodando em tempo real.

<img width="985" height="429" alt="Image" src="https://github.com/user-attachments/assets/791e9980-e109-4afb-b37e-08c2c2d7dd7a" />

**Demonstração do Sistema (Mock -> Java -> Grafana):**

Este vídeo demonstra a arquitetura funcionando: 
o script Node.js (Mock) enviando os pacotes UDP, o terminal do Java recebendo-os, e o Grafana plotando a linha no gráfico automaticamente.

https://github.com/user-attachments/assets/b126296d-f3fe-4e23-8de2-3ee096acd3ab
