function gerarDigito(corpoCpf) {
    let multiplicador = corpoCpf.length + 1;
    let soma = 0;
    
    for (let numero of corpoCpf) {
        soma += Number(numero) * multiplicador--;
    }
    
    let resto = (soma * 10) % 11;
    return resto === 10 || resto === 11 ? 0 : resto;
}

function gerarCPF() {
    let noveDigitos = '';
    for (let i = 0; i < 9; i++) {
        noveDigitos += Math.floor(Math.random() * 10);
    }
    
    const d1 = gerarDigito(noveDigitos);
    const d2 = gerarDigito(noveDigitos + d1);
    
    const cpfFinal = noveDigitos + d1 + d2;
    return cpfFinal.replace(/(\d{3})(\d{3})(\d{3})(\d{2})/, "$1.$2.$3-$4");
}

function renderizarCPF() {
    document.getElementById('cpf-display').innerText = gerarCPF();
}