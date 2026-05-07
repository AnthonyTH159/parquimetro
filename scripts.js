class Tarifa {
    #tabela;
    constructor(){
        this.#tabela = [
            {valor: 1.00, tempo: 30},
            {valor: 1.75, tempo: 60},
            {valor: 3.00, tempo: 120}
        ]
    }
//metodos

obterTempoEValor(valorPago) {
    if (valorPago < 1.00) {
        return (`Valor insuficiente. O valor mínimo é R$ 1,00.`)
    }
    for (let i = this.#tabela.length - 1; i >= 0; i--) {
        if (valorPago >= this.#tabela[i].valor) {
            const troco = valorPago - this.#tabela[i].valor
            return { 
                tempo: this.#tabela[i].tempo, 
                valorUtilizado: this.#tabela[i].valor,
                troco: troco
            };
        }
    }
}
get tabela() {
    return this.#tabela
}

}

class Parquimetro {
    #tarifa;
    constructor(tarifa){
        this.#tarifa = tarifa
    }

    pagar(valorPago) {
        const resultado = this.#tarifa.obterTempoEValor(valorPago);
        if (typeof resultado === 'string') {
            return {
                sucesso: false,
                mensagem: resultado
            };
        }
        return {
            sucesso: true,
            tempo: resultado.tempo,
            valorUtilizado: resultado.valorUtilizado,
            troco: resultado.troco
        };

    }
}

// === Inicialização ===
const tarifa = new Tarifa();
const parquimetro = new Parquimetro(tarifa);

// === Evento do botão ===
document.getElementById('btnPagar').addEventListener('click', () => {
    const valorInput = parseFloat(document.getElementById('valor').value);
    const resultadoDiv = document.getElementById('resultado');

    // Validação
    if (isNaN(valorInput) || valorInput <= 0) {
        resultadoDiv.innerHTML = `<span style="color: red;">Por favor, insira um valor válido.</span>`;
        return;
    }

    const resultado = parquimetro.pagar(valorInput);

    if (resultado.sucesso) {
        let html = `
            <strong>Tempo de estacionamento:</strong> ${resultado.tempo} minutos<br>
            <strong>Valor utilizado:</strong> R$ ${resultado.valorUtilizado.toFixed(2)}
        `;

        if (resultado.troco > 0) {
            html += `<br><strong>Troco:</strong> R$ ${resultado.troco.toFixed(2)}`;
        }

        resultadoDiv.innerHTML = html;
        resultadoDiv.style.color = "green";
    } else {
        resultadoDiv.innerHTML = resultado.mensagem;
        resultadoDiv.style.color = "red";
    }
});