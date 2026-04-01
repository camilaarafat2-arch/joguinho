const readline = require('readline').createInterface({
  input: process.stdin,
  output: process.stdout
});

const numeroSecreto = Math.floor(Math.random() * 10) + 1;

console.log("--- JOGO DE ADIVINHAÇÃO");
console.log("Tente adivinhar o número de 1 a 10");

const perguntar = () => {
  readline.question('Qual o seu palpite? ', (chute) => {
    if (parseInt(chute) === numeroSecreto) {
      console.log('Parabéns! Você acertou!');
      readline.close();
    } else {
      console.log('Errado! Tente novamente.');
      perguntar();
    }
  });
};

perguntar();