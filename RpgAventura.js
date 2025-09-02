class Personagem {
    constructor(vidaInicial, ataqueInicial, defesaBase, nomePersonagem) {
        this.vida = vidaInicial;
        this.ataque = ataqueInicial;
        this.defesa = defesaBase;
        this.nome = nomePersonagem;
        this.nivel = 1;
    }

    status() {
        console.log(`Nome: ${this.nome}`);
        console.log(`Seu nivel é ${this.nivel}`);
        console.log(`O nivel de ataque é: ${this.ataque}`);
        console.log(`Seu nivel de defesa: ${this.defesa}`);
        console.log(`Sua vida base é: ${this.vida}`);
    }

    upar() {
        this.nivel++;
        this.vida += 2;
        this.ataque += 1;
        this.defesa += 2;
        console.log(`O nivel do ${this.nome} subiu de nivel para ${this.nivel}`);
    }
}

// criação do personagem
let personagem1 = new Personagem(2, 3, 1, "James");
let personagem2 = new Personagem(3, 4, 3, "Maria");

personagem1.status();
console.log("================");
personagem2.status();
console.log("================");

function batalha(p1, p2) {
    console.log(`⚔️ ${p1.nome} vs ${p2.nome}`);

    // dano decidido por ataque e defesa
    let danoP1 = p1.ataque - p2.defesa;
    let danoP2 = p2.ataque - p1.defesa;

    if (danoP1 < 0) danoP1 = 0;
    if (danoP2 < 0) danoP2 = 0;

    // dar o dano
    let vidaFinalP1 = p1.vida - danoP2;
    let vidaFinalP2 = p2.vida - danoP1;

    console.log(`${p1.nome} causa ${danoP1} de dano em ${p2.nome}`);
    console.log(`${p2.nome} causa ${danoP2} de dano em ${p1.nome}`);

    // vitoria
    if (vidaFinalP1 > vidaFinalP2) {
        console.log(`${p1.nome} venceu a batalha!`);
        p1.upar(); // upar de nivel por vitoria
    } else if (vidaFinalP2 > vidaFinalP1) {
        console.log(`${p2.nome} venceu a batalha!`);
        console.log("====================")
        p2.upar();
    } else {
        console.log("ninguem foi a valhalha!");
    }
}

batalha(personagem1, personagem2);
