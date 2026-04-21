document.addEventListener("DOMContentLoaded", () => {

const form = document.querySelector("form");

const nome = document.getElementById("nome");
const prontuario = document.getElementById("prontuario");
const solicitante = document.getElementById("solicitante");
const setor = document.getElementById("setor");
const mensagem = document.getElementById("mensagem");

const listaSolicitados = document.getElementById("ListaSolicitados");
const listaProcurando = document.getElementById("ListaProcurando");
const listaEncontrados = document.getElementById("ListaEncontrados");


function criarPedidoHTML(dados){

const pedido = document.createElement("div");
pedido.classList.add("pedido");

pedido.innerHTML = `
<button class="passar">></button>

<span class="nome">${dados.nome}</span>
<span class="prontuario">${dados.prontuario}</span>
<span class="setor">${dados.setor}</span>
<span class="mensagem">${dados.mensagem}</span>
<span class="solicitante">${dados.solicitante}</span>
<span class="data">${dados.data}</span>
`;

const botao = pedido.querySelector(".passar");

botao.addEventListener("click", () => moverPedido(pedido, botao));

return pedido;

}


function moverPedido(pedido, botao){

const container = pedido.parentElement;

if(container.id === "ListaSolicitados"){

listaProcurando.appendChild(pedido);
botao.textContent = ">";

}

else if(container.id === "ListaProcurando"){

listaEncontrados.appendChild(pedido);
botao.textContent = "✔";
botao.disabled = true;

}

}


form.addEventListener("submit", (e) => {

e.preventDefault();

if(nome.value.trim() === "" || prontuario.value.trim() === ""){
alert("Preencha Nome e Prontuário");
return;
}

const agora = new Date();

const dataFormatada =
agora.toLocaleDateString("pt-BR") + " " +
agora.toLocaleTimeString("pt-BR", {hour: '2-digit', minute:'2-digit'});


const dados = {

nome: nome.value,
prontuario: prontuario.value,
setor: setor.value,
mensagem: mensagem.value,
solicitante: solicitante.value,
data: dataFormatada

};

const pedido = criarPedidoHTML(dados);

listaSolicitados.appendChild(pedido);

form.reset();

});

});