// Array para armazenar os itens do carrinho
let carrinho = [];

// Função para adicionar um produto ao carrinho
function adicionarAoCarrinho(nome, preco) {
    carrinho.push({ nome, preco });
    atualizarCarrinho();
    alert(`${nome} adicionado ao carrinho!`);
}

// Função para atualizar a contagem do carrinho
function atualizarCarrinho() {
    const contador = document.getElementById('contador-carrinho');
    if (contador) {
        contador.textContent = carrinho.length;
    }

    // Se estivermos na página do carrinho, atualize a lista
    if (window.location.pathname.endsWith('carrinho.html')) {
        renderizarCarrinho();
    }
}

// Função para renderizar os itens do carrinho
function renderizarCarrinho() {
    const container = document.getElementById('itens-carrinho');
    const totalContainer = document.getElementById('valor-total');
    let total = 0;

    if (container) {
        container.innerHTML = ''; // Limpa o container

        carrinho.forEach((item, index) => {
            total += item.preco;
            container.innerHTML += `
                <div class="item-carrinho">
                    <p>${item.nome} - R$ ${item.preco.toFixed(2)}</p>
                    <button onclick="removerDoCarrinho(${index})">Remover</button>
                </div>
            `;
        });

        totalContainer.textContent = total.toFixed(2);
    }
}

// Função para remover um item do carrinho
function removerDoCarrinho(index) {
    carrinho.splice(index, 1);
    atualizarCarrinho();
}

// Função para finalizar a compra
function finalizarCompra() {
    if (carrinho.length === 0) {
        alert("Seu carrinho está vazio!");
        return;
    }

    alert("Compra finalizada com sucesso! Obrigado.");
    carrinho = [];
    atualizarCarrinho();
}

// Atualiza o carrinho quando a página carrega
document.addEventListener('DOMContentLoaded', atualizarCarrinho);