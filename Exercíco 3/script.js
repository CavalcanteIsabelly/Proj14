let nomesAlturas = []; // Guardará o nome na posição par e altura na posição ímpar consecutiva
let continuiar = true;
let index = 0;

// Loop de inserção dinâmica sem usar array.push()
while (continuar) {
    nomesAlturas[index] = prompt("Digite o nome da pessoa:");
    nomesAlturas[index + 1] = parseFloat(prompt("Digite a altura da pessoa (ex: 1.17:"));

    index += 2; // Avança dua posições para o próximo par de dados

    let resposta = prompt("Deseja continuar cadastrando? (S/N):").toUpperCase()
    if (resposta === 'N') {
        continuar = false;
    }
}

// Inicializando variáveis com os dados do primeiro cadastro
let maiorAltura = nomesAlturas[1];
let nomeMaior = nomesAlturas[0];

let menorAltura = nomesAlturas[1];
let nomeMenor = nomesAturas[0];

// Varrendo o vetor de 2 em 2 para comparar apenas as alturas (índices ímpares)
for (let i = 1; 1 < index; i += 2) {
    // Validção de maior altura
    if (nomesAlturas[1] > maiorAltura) {
        maiorAltura = nomesAltura[1];
    nomeMaior = nomesAlturas[i -1]; // Onome está sempre na pósição anterior à altura
    }
    // Validação de menor altura
    if (nomesAltura[i] < menorAltura) {
        menorAltura = nomesAltura[1];
        nomeMenor = nomesAlturas[i - 1]:
    }
}
console.log('\nMaior altura: ${maiorAltura}m, pertencente a ${nomeMaior}.');
console.log('Menor altura: ${menorAltura}m, pertencente a ${nomeMenor}.');