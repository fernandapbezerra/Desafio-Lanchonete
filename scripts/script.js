const inputPedido = document.getElementById('inputPedido');
const btnAdicionar = document.getElementById('btnAdicionar');
const listaPedidos = document.getElementById('listaPedidos');
const btnAtender = document.getElementById('btnAtender');
const pedidoAtualExibicao = document.getElementById('pedidoAtual');

function adicionarPedido() {
    const textoPedido = inputPedido.value.trim();
    if (textoPedido === "") {
        alert("Por favor, digite um pedido!");
        return;
    }
    const novoItem = document.createElement('li');
    const spanTexto = document.createElement('span');
    spanTexto.innerText = textoPedido;
    spanTexto.addEventListener('click', () => {
        if (spanTexto.style.textDecoration === "line-through") {
            spanTexto.style.textDecoration = "none";
        } else {
            spanTexto.style.textDecoration = "line-through";
        }
    });
    const btnRemover = document.createElement('button');
    btnRemover.innerText = "❌";
    btnRemover.onclick = () => novoItem.remove();
    novoItem.appendChild(spanTexto);
    novoItem.appendChild(btnRemover);
    listaPedidos.appendChild(novoItem);
    inputPedido.value = "";
    inputPedido.focus();
}
function atenderProximo() {
    const primeiroPedido = listaPedidos.querySelector('li');
    if (primeiroPedido) {
        const texto = primeiroPedido.querySelector('span').innerText;
        pedidoAtualExibicao.innerText = "Atendendo: " + texto;
        pedidoAtualExibicao.style.color = "#ff6b00"; 
        primeiroPedido.remove();
    } else {
        pedidoAtualExibicao.innerText = "Nenhum pedido na fila!";
        pedidoAtualExibicao.style.color = "red";
    }
}
btnAdicionar.addEventListener('click', adicionarPedido);
inputPedido.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') adicionarPedido();
});
btnAtender.addEventListener('click', atenderProximo);