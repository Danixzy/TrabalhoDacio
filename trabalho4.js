function fatorial(num) {
  if (num === 0 || num === 1) return 1;
  let result = 1;
  for (let i = 2; i <= num; i++) {
    result *= i;
  }
  return result;
}

function combinatoria(n, k) {
  return fatorial(n) / (fatorial(k) * fatorial(n - k));
}

let n = parseInt(prompt("Digite o valor de n:"));
let k = parseInt(prompt("Digite o valor de k:"));
console.log(`Combinatória de ${n} elementos tomados ${k} a ${k}: ${combinatoria(n, k)}`);
