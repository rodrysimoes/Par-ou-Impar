function submeter() {
    const numeroInput = document.getElementById('n1');
    const resultadoElement = document.getElementById('resultado');
    const body = document.body;
    const numero = parseInt(numeroInput.value);
    
// Remover classes anteriores do body
body.classList.remove('par', 'impar', 'erro');

// Verificar se o campo está vazio
if (numeroInput.value === '') {
    resultadoElement.textContent = 'Por favor, digite um número!';
    body.classList.add('erro');
    return;
}

// Verificar se é um número válido
if (isNaN(numero)) {
    resultadoElement.textContent = 'Por favor, digite um número válido!';
    body.classList.add('erro');
    return;
}

// Verificar se é par ou ímpar
if (numero % 2 === 0) {
    resultadoElement.textContent = `O número ${numero} é PAR!`;
    body.classList.add('par');
} else {
    resultadoElement.textContent = `O número ${numero} é ÍMPAR!`;
    body.classList.add('impar');
}

// Adicionar animação de resultado
resultadoElement.style.transform = 'scale(1.05)';
setTimeout(() => {
    resultadoElement.style.transform = 'scale(1)';
}, 300);
}

function limpar() {
    document.getElementById('n1').value = '';
    document.getElementById('resultado').textContent = '';
    
    // Resetar estilos
    const resultadoElement = document.getElementById('resultado');
    const body = document.body;
    
    resultadoElement.style.transform = '';
    body.classList.remove('par', 'impar', 'erro');
}

// Adicionar funcionalidade de Enter para submeter
document.getElementById('n1').addEventListener('keypress', function(event) {
    if (event.key === 'Enter') {
        submeter();
    }
});

// Adicionar foco automático no input quando a página carregar
window.addEventListener('load', function() {
    document.getElementById('n1').focus();
});