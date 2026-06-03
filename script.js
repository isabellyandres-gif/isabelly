// Seleção dos elementos do DOM
const sliderTech = document.getElementById('slider-tecnologia');
const valorTech = document.getElementById('valor-tech');
const statusProducao = document.getElementById('status-producao');
const statusAmbiente = document.getElementById('status-ambiente');

// Função que calcula o impacto ambiental e produtivo
function atualizarSimulador() {
    const valor = parseInt(sliderTech.value);
    
    // Atualiza o texto do slider
    valorTech.textContent = valor;

    // Lógica para Produção
    if (valor < 30) {
        statusProducao.textContent = "Baixa Eficiência 📉";
        statusProducao.style.color = "#d32f2f"; // Vermelho
    } else if (valor >= 30 && valor <= 70) {
        statusProducao.textContent = "Moderada e Estável 🌾";
        statusProducao.style.color = "#f57c00"; // Laranja
    } else {
        statusProducao.textContent = "Alta Performance 🚀";
        statusProducao.style.color = "#2e7d32"; // Verde
    }

    // Lógica para o Meio Ambiente (Equilíbrio Sustentável)
    // Tecnologia muito baixa prejudica por falta de manejo, tecnologia alta ajuda, mas se for desregrada pode saturar.
    if (valor < 25) {
        statusAmbiente.textContent = "Risco de Degradação ⚠️";
        statusAmbiente.style.color = "#d32f2f";
    } else if (valor >= 25 && valor <= 80) {
        statusAmbiente.textContent = "Preservado / Sustentável ✅";
        statusAmbiente.style.color = "#2e7d32";
    } else {
        statusAmbiente.textContent = "Atenção: Monitorar Recursos 🔍";
        statusAmbiente.style.color = "#f57c00";
    }
}

// Escuta as mudanças no slider (arrastar)
sliderTech.addEventListener('input', atualizarSimulador);

// Inicializa o simulador com o valor padrão do HTML
atualizarSimulador();