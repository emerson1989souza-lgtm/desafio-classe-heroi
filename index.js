
class Heroi {
    constructor(nome, idade, tipo) {
        this.nome = nome;
        this.idade = idade;
        this.tipo = tipo;
    }

    atacar() {
        let ataque = "";

        switch (this.tipo) {
            case "mago":
                ataque = "magia";
                break;

            case "guerreiro":
                ataque = "espada";
                break;

            case "monge":
                ataque = "artes marciais";
                break;

            case "ninja":
                ataque = "shuriken";
                break;

            default:
                ataque = "ataque desconhecido";
        }

        console.log(`O ${this.tipo} atacou usando ${ataque}`);
    }
}

// Criando os objetos
let herois = [
    new Heroi("Arthur", 25, "guerreiro"),
    new Heroi("Merlin", 100, "mago"),
    new Heroi("Bruce", 30, "monge"),
    new Heroi("Hanzo", 28, "ninja")
];

// Percorrendo os heróis
for (let heroi of herois) {
    heroi.atacar();
}
