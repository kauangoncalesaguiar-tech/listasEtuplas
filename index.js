//listas de frutas

const listaFrutas = ['Banana', 'Maçã', 'Mangá', 'Melão', 'Mamão'];

//console.log ('A lista contém', listaFrutas);
//console.log ('A primeira fruta é', listaFrutas[0]);
//console.log ('A ultima fruta é', listaFrutas[4]);

//lista de números inteiros

const listaNumbers = [25, 30, 12, 8, 17, 5];
let somaTotal = 0;
for (let i = 0; i < listaNumbers.length; i++) {
    somaTotal += listaNumbers[i] 
}
//console.log (somaTotal);

//Lista de 10 números

const deznumeros = [1, 15, 29, 30, 21, 7, 4, 21, 22, 19];
let maiorNumero = Math.max (...deznumeros);

//console.log (maiorNumero);


//==================================================TUPLAS=====================================================================


const aluno = ['Felipe', 17, '2A'];
//console.log ('Os dados do aluno são,', aluno[0], aluno[1], aluno[2]);

const compras = ['Pão de Queijo 200g', 24.99, 98];
//console.log ('O', compras[0], 'ficou ', compras[1], 'e há no estoque ', compras [2], 'restantes');


//const cartaz = [
//    ['Transformers', '2009', 'Ação / Ficção cientifica'],
//    ['Kill Bill', '2003', 'Ação/Aventura'],
//    ['Avatar', '2009', 'Ação / Aventura'],
//];

let cartaz = [
    ['Transformers', '2009', 'Ação / Ficção cientifica'],
    ['Kill Bill', '2003', 'Ação/Aventura'],
    ['Avatar', '2009', 'Ação / Aventura'],
];

console.log ('Primeiro filme', cartaz[0]);
console.log ('Segundo filme', cartaz[1]);
console.log ('Terceiro filme', cartaz[2]);
