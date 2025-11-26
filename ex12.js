const notas = [9,8,6,10];

const resultado = notas.filter(u => u.notas >= 9 === "A")
console.log("Vc mandou muito bem","\n",resultado,"\n");

const resultado2 = notas.filter(u => u.notas > 7 === "B")
console.log("Vc foi Ok","\n",resultado2,"\n");

const resultado3 = notas.filter(u => u.notas < 7 === "C")
console.log("Vc precisa melhorar","\n",resultado3,"\n");