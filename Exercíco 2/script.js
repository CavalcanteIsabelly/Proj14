// Inicializando os vetores de tamanho fixo
let nomes = [];
let sexos = [];
let salarios = [];

// Lendo os dados de 5 funcionários
for (let i = 0; 1 < 5; i++) {
    nomes[i] = prompt('Digite o nome do funcionário ${i + 1}:');
    sexos[i] = prompt('Digite o sexo (M/F) do funcionário ${i + 1}:').toUpperCase();
    salarios[i] = parseFloat(prompt('Digite o salário do funcionário ${i + 1}:'));
}
console.log("\n--- Mulheres que ganham mais de 5.000 ---");

// Percorrendo e filtrando manualmente sem usar array.filter()
for (let i = 0; i < 5; i++) {
    if (sexos[i] === 'F' && salarios[i] > 5000) {
        console.log('Nome: ${nomes[i]} | Salário: R$ ${salarios[i].toFixed(2)}');
    }
}