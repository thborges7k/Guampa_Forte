// script.js - Gerenciamento do carrinho de compras

// Função para inicializar o carrinho
function inicializarCarrinho() {
    let carrinho = localStorage.getItem('carrinho');
    if (!carrinho) {
        carrinho = [];
        localStorage.setItem('carrinho', JSON.stringify(carrinho));
    } else {
        carrinho = JSON.parse(carrinho);
    }
    atualizarContadorCarrinho();
    
    // Se estamos na página do carrinho, exibir os itens
    if (window.location.pathname.includes('carrinho.html')) {
        exibirItensCarrinho();
    }
    
    return carrinho;
}

// Função para adicionar item ao carrinho
function adicionarAoCarrinho(nome, preco) {
    let carrinho = JSON.parse(localStorage.getItem('carrinho')) || [];
    
    // Verificar se o produto já está no carrinho
    const itemExistente = carrinho.find(item => item.nome === nome);
    
    if (itemExistente) {
        itemExistente.quantidade += 1;
    } else {
        carrinho.push({
            nome: nome,
            preco: preco,
            quantidade: 1
        });
    }
    
    localStorage.setItem('carrinho', JSON.stringify(carrinho));
    atualizarContadorCarrinho();
    
    // Mostrar mensagem de sucesso
    alert(`${nome} foi adicionado ao carrinho!`);
}

// Função para atualizar o contador do carrinho
function atualizarContadorCarrinho() {
    const carrinho = JSON.parse(localStorage.getItem('carrinho')) || [];
    const totalItens = carrinho.reduce((total, item) => total + item.quantidade, 0);
    
    // Atualizar contadores em todas as páginas
    const contadores = document.querySelectorAll('#contador-carrinho, #mobile-contador-carrinho');
    contadores.forEach(contador => {
        if (contador) {
            contador.textContent = totalItens;
        }
    });
}

// Função para exibir itens no carrinho
function exibirItensCarrinho() {
    const carrinho = JSON.parse(localStorage.getItem('carrinho')) || [];
    const container = document.getElementById('itens-carrinho');
    const resumo = document.getElementById('cart-summary');
    
    if (!container) return;
    
    if (carrinho.length === 0) {
        container.innerHTML = `
            <div class="p-6 text-center">
                <i data-feather="shopping-cart" class="w-12 h-12 mx-auto text-gray-400"></i>
                <h3 class="mt-2 text-lg font-medium text-gray-900">Seu carrinho está vazio</h3>
                <p class="mt-1 text-gray-500">Adicione produtos para continuar</p>
                <div class="mt-6">
                    <a href="produtos.html" class="inline-flex items-center px-4 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-mate hover:bg-mate-light">
                        Ver Produtos
                    </a>
                </div>
            </div>
        `;
        if (resumo) resumo.classList.add('hidden');
    } else {
        let html = '';
        let total = 0;
        
        carrinho.forEach(item => {
            const itemTotal = item.preco * item.quantidade;
            total += itemTotal;
            
            // Corrigir aspas no nome para evitar problemas com JavaScript
            const nomeEscapado = item.nome.replace(/'/g, "\\'");
            
            html += `
                <div class="px-4 py-5 sm:px-6 flex justify-between items-center">
                    <div>
                        <h4 class="text-lg font-medium text-gray-900">${item.nome}</h4>
                        <p class="text-gray-500">R$ ${item.preco.toFixed(2)} cada</p>
                    </div>
                    <div class="flex items-center">
                        <button onclick="alterarQuantidade('${nomeEscapado}', ${item.quantidade - 1})" class="bg-gray-200 text-gray-700 px-2 py-1 rounded-l-md">-</button>
                        <span class="bg-gray-100 px-3 py-1">${item.quantidade}</span>
                        <button onclick="alterarQuantidade('${nomeEscapado}', ${item.quantidade + 1})" class="bg-gray-200 text-gray-700 px-2 py-1 rounded-r-md">+</button>
                        <button onclick="removerItem('${nomeEscapado}')" class="ml-4 text-red-500 hover:text-red-700">
                            <i data-feather="trash-2" class="w-5 h-5"></i>
                        </button>
                    </div>
                    <p class="text-lg font-medium text-mate">R$ ${itemTotal.toFixed(2)}</p>
                </div>
            `;
        });
        
        container.innerHTML = html;
        if (resumo) {
            document.getElementById('valor-total').textContent = total.toFixed(2);
            resumo.classList.remove('hidden');
        }
    }
    
    // Atualizar ícones
    if (typeof feather !== 'undefined') {
        feather.replace();
    }
}

// Função para alterar a quantidade de um item
function alterarQuantidade(nome, novaQuantidade) {
    let carrinho = JSON.parse(localStorage.getItem('carrinho')) || [];
    
    const itemIndex = carrinho.findIndex(item => item.nome === nome);
    
    if (itemIndex !== -1) {
        if (novaQuantidade <= 0) {
            carrinho.splice(itemIndex, 1);
        } else {
            carrinho[itemIndex].quantidade = novaQuantidade;
        }
        
        localStorage.setItem('carrinho', JSON.stringify(carrinho));
        atualizarContadorCarrinho();
        exibirItensCarrinho();
    }
}

// Função para remover um item do carrinho
function removerItem(nome) {
    let carrinho = JSON.parse(localStorage.getItem('carrinho')) || [];
    carrinho = carrinho.filter(item => item.nome !== nome);
    
    localStorage.setItem('carrinho', JSON.stringify(carrinho));
    atualizarContadorCarrinho();
    exibirItensCarrinho();
}

// Função para finalizar a compra
function finalizarCompra() {
    const carrinho = JSON.parse(localStorage.getItem('carrinho')) || [];
    
    if (carrinho.length === 0) {
        alert('Seu carrinho está vazio!');
        return;
    }
    
    // Limpar carrinho após compra
    localStorage.setItem('carrinho', JSON.stringify([]));
    atualizarContadorCarrinho();
    
    alert('Compra finalizada com sucesso! Obrigado pela preferência.');
    exibirItensCarrinho();
}

// Inicializar o carrinho quando a página carregar
document.addEventListener('DOMContentLoaded', function() {
    inicializarCarrinho();
});

// Tornar funções disponíveis globalmente para o HTML
window.inicializarCarrinho = inicializarCarrinho;
window.adicionarAoCarrinho = adicionarAoCarrinho;
window.atualizarContadorCarrinho = atualizarContadorCarrinho;
window.exibirItensCarrinho = exibirItensCarrinho;
window.alterarQuantidade = alterarQuantidade;
window.removerItem = removerItem;
window.finalizarCompra = finalizarCompra;