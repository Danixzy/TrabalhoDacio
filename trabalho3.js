function resultadoAluno(notas) {
  let media = notas.reduce((acc, nota) => acc + nota, 0) / notas.length;
  if (media >= 7) {
    return "Aprovado";
  } else if (media >= 4) {
    return "Final";
  } else {
    return "Reprovado";
  }
}

let notasAluno = [];
for (let i = 1; i <= 4; i++) {
  let nota = parseFloat(prompt(`Digite a ${i}ª nota: `));
  notasAluno.push(nota);
}
console.log(`Resultado do aluno: ${resultadoAluno(notasAluno)}`);
