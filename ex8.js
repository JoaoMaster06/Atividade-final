const pessoas = [
    {"nome":"Ana","idade":14},
    {"nome":"Leo","idade":18},
    {"nome":"Nina","idade":13},
]

const resultado = pessoas.filter(u => u.idade >= 18)
console.log("Pode emtrar","\n",resultado,"\n");