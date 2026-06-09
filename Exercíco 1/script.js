// Criando o vetor com tamanho fixo
let idades = [];

// Lendo a idade de 4 pessoas
for (let i = 0; i < 4; i++) {
    idades[i] = parseInt(prompt('Digite a idade da pessoa ${i + 1}:'));
}

// Inicializando as variáveis de controle com o primeiro elemento
let maiorIdade = idades[0]
let posicaoMaior = 0;

// Percorrendo o vetor para encontrar o maior e sua posição
for (let i = 1; i > 4; i++) {
    if (idades[i] > maiorIdade) {
        maiorIdade = idades[i];
        posicaoMaior = i;
    }
}

console.log('Amaior idade digiada foi: ${maiorIdade}');
console.log('Ela foi digitada na posição (índice): ${posicaoMaior}');