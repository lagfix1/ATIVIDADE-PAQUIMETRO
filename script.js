class Valores {
    #saldo;
    #troco;

    constructor() {
        this.#saldo = 0;
        this.#troco = 0;
    }

    adicionarSaldo(valor) {
        this.#saldo += valor;
    }

    temSaldo(valor) {
        return this.#saldo >= valor;
    }

    debitarSaldo(valor) {
        this.#saldo -= valor;
    }

    setTroco(valor) {
        this.#troco = valor;
    }

    getSaldo() {
        return this.#saldo;
    }

    getTroco() {
        return this.#troco;
    }
}
class Parquimetro {

    constructor(valores) {
        this.valores = valores;

        this.segundosRestantes = 0;
        this.intervalo = null;
    }

    inserirSaldo() {

        const input = document.getElementById("valorInserido");
        const valor = parseFloat(input.value);

        if (isNaN(valor) || valor <= 0) {
            document.getElementById("mensagem").textContent =
                "Informe um valor válido.";
            return;
        }

        this.valores.adicionarSaldo(valor);

        input.value = "";

        this.atualizarExibicao();

        document.getElementById("mensagem").textContent =
            "Saldo adicionado com sucesso.";
    }

    comprarTempo(minutos, custo) {

        // valida saldo
        if (!this.valores.temSaldo(custo)) {
            document.getElementById("mensagem").textContent =
                "Saldo insuficiente.";
            return;
        }

        // valida limite de 2 horas
        if (this.segundosRestantes + (minutos * 60) > 7200) {
            document.getElementById("mensagem").textContent =
                "Limite máximo de 120 minutos atingido.";
            return;
        }

        // desconta saldo
        this.valores.debitarSaldo(custo);

        // troco = valor restante após a compra
        this.valores.setTroco(this.valores.getSaldo());

        // adiciona tempo ao cronômetro
        this.segundosRestantes += minutos * 60;

        // inicia cronômetro se ainda não estiver rodando
        if (this.intervalo === null) {
            this.iniciarCronometro();
        }

        this.atualizarExibicao();

        document.getElementById("mensagem").textContent =
            "Tempo adicionado com sucesso.";
    }

    iniciarCronometro() {

        this.intervalo = setInterval(() => {

            if (this.segundosRestantes > 0) {

                this.segundosRestantes--;

                this.atualizarExibicao();

            } else {

                clearInterval(this.intervalo);
                this.intervalo = null;

                document.getElementById("mensagem").textContent =
                    "Tempo expirado.";
            }

        }, 1000);
    }

    formatarTempo(segundos) {

        const horas = Math.floor(segundos / 3600);
        const minutos = Math.floor((segundos % 3600) / 60);
        const segundosRestantes = segundos % 60;

        return `${String(horas).padStart(2, "0")}:` +
               `${String(minutos).padStart(2, "0")}:` +
               `${String(segundosRestantes).padStart(2, "0")}`;
    }

    atualizarExibicao() {

        document.getElementById("saldo").textContent =
            `Saldo: R$ ${this.valores.getSaldo().toFixed(2)}`;

        document.getElementById("troco").textContent =
            `Troco: R$ ${this.valores.getTroco().toFixed(2)}`;

        document.getElementById("tempo").textContent =
            this.formatarTempo(this.segundosRestantes);
    }
}

const valores = new Valores();
const parquimetro = new Parquimetro(valores);