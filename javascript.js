// function executar (){
//             const nome = document.getElementById('nome').value;
//             document.getElementById('saida').innerHTML = "Olá, " + nome;
// }

// function calcular (){
//     const precounitario = document.getElementById('precounitario').value;
//     const quantidade = document.getElementById('quantidade').value;
//     const total = precounitario * quantidade;
//     document.getElementById('resultado').innerHTML = "O valor total é R$ " + String(total);
// }

function verificarIdade (){
    const idade = document.getElementById('idade').value;
    const maior = idade >= 18;
    document.getElementById('mensagem').innerHTML = maior;
}