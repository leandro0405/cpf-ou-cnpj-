// script.js
function gerarCPF() {
    let cpf = "";
    
    // Gerar os 9 primeiros dígitos aleatórios
    for (let i = 0; i < 9; i++) {
        cpf += Math.floor(Math.random() * 10);
    }
    
    // Calcular o primeiro dígito verificador
    let soma = 0;
    let multiplicadores = [10, 9, 8, 7, 6, 5, 4, 3, 2];
    
    for (let i = 0; i < 9; i++) {
        soma += cpf[i] * multiplicadores[i];
    }
    
    let primeiroDigito = 11 - (soma % 11);
    if (primeiroDigito >= 10) primeiroDigito = 0;
    
    cpf += primeiroDigito;
    
    // Calcular o segundo dígito verificador
    soma = 0;
    multiplicadores = [11, 10, 9, 8, 7, 6, 5, 4, 3, 2];
    
    for (let i = 0; i < 10; i++) {
        soma += cpf[i] * multiplicadores[i];
    }
    
    let segundoDigito = 11 - (soma % 11);
    if (segundoDigito >= 10) segundoDigito = 0;
    
    cpf += segundoDigito;
    
    // Formatar o CPF
    let cpfFormatado = cpf.slice(0, 3) + '.' + cpf.slice(3, 6) + '.' + cpf.slice(6, 9) + '-' + cpf.slice(9, 11);
    
    document.getElementById("cpf").innerText = cpfFormatado;
}