const produtos = [
    {"produto":"Lápis","preco": 2},
    {"produto":"Mochila","preco": 80},
    {"produto":"Caderno","preco": 15},
];

const resultado = produtos.filter(u => u.preco < 20)
console.log("Esse produto é menor que 20 reais","\n",resultado,"\n");