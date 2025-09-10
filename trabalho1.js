function divisores(num) {
  let divisores = [];
  for (let i = 1; i <= num; i++) {
    if (num % i === 0) {
      divisores.push(i);
    }
  }
  return divisores;
}

let numero = parseInt(prompt("Digite um número:"));
console.log(`Divisores de ${numero}: ${divisores(numero).join(", ")}`);
