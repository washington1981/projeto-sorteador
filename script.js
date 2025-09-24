// Lógica para sortear nomes
document.getElementById('sortear-nome-btn').addEventListener('click', function() {
    const nomesTexto = document.getElementById('nomes').value;
    const nomesArray = nomesTexto.split('\n').filter(nome => nome.trim() !== '');

    if (nomesArray.length === 0) {
        document.getElementById('resultado').textContent = 'Por favor, insira os nomes.';
        return;
    }

    const indiceSorteado = Math.floor(Math.random() * nomesArray.length);
    const nomeSorteado = nomesArray[indiceSorteado];
    
    document.getElementById('resultado').textContent = `O nome sorteado é: ${nomeSorteado}`;
});

// Lógica para sortear números
document.getElementById('sortear-numero-btn').addEventListener('click', function() {
    const minStr = document.getElementById('min-numero').value;
    const maxStr = document.getElementById('max-numero').value;

    const min = parseInt(minStr, 10);
    const max = parseInt(maxStr, 10);

    // Validação dos números
    if (isNaN(min) || isNaN(max) || min > max) {
        document.getElementById('resultado').textContent = 'Por favor, insira um intervalo de números válido.';
        return;
    }

    // A fórmula para gerar um número inteiro aleatório no intervalo [min, max]
    // é: Math.floor(Math.random() * (max - min + 1)) + min
    const numeroSorteado = Math.floor(Math.random() * (max - min + 1)) + min;
    
    document.getElementById('resultado').textContent = `O número sorteado é: ${numeroSorteado}`;
});
