// Arrays para armazenar os dados da venda
let listaItens = [];
let listaDescontos = [];

// Função para adicionar um item (produto ou número)
function adicionarItem() {
    const nome = document.getElementById('itemNome').value;
    const valor = parseFloat(document.getElementById('itemValor').value);

    if (nome && !isNaN(valor) && valor > 0) {
        listaItens.push({ nome, valor });
        atualizarResumo();
        // Limpa apenas os campos de item
        document.getElementById('itemNome').value = '';
        document.getElementById('itemValor').value = '';
        document.getElementById('itemNome').focus();
    } else {
        alert("Por favor, insira um nome e um valor válido para o item.");
    }
}

// Função para adicionar um desconto
function adicionarDesconto() {
    const nome = document.getElementById('descontoNome').value || "Desconto";
    const valor = parseFloat(document.getElementById('descontoValor').value);

    if (!isNaN(valor) && valor > 0) {
        listaDescontos.push({ nome, valor });
        atualizarResumo();
        // Limpa os campos de desconto
        document.getElementById('descontoNome').value = '';
        document.getElementById('descontoValor').value = '';
    } else {
        alert("Insira um valor válido para o desconto.");
    }
}

// Calcula os totais e atualiza a tela
function atualizarResumo() {
    const listaVenda = document.getElementById('listaVenda');
    const totalExibicao = document.getElementById('totalFinal');
    
    let html = '';
    let subtotal = 0;
    let totalDescontos = 0;

    // Adiciona itens no HTML
    listaItens.forEach(item => {
        subtotal += item.valor;
        html += `<li><span>${item.nome}</span> <span>R$ ${item.valor.toFixed(2)}</span></li>`;
    });

    // Adiciona descontos no HTML (em vermelho na tela)
    listaDescontos.forEach(desc => {
        totalDescontos += desc.valor;
        html += `<li style="color: #ff5252;"><span>[DESC] ${desc.nome}</span> <span>- R$ ${desc.valor.toFixed(2)}</span></li>`;
    });

    const totalFinal = subtotal - totalDescontos;

    listaVenda.innerHTML = html;
    totalExibicao.innerHTML = `<strong>Total: R$ ${totalFinal.toFixed(2)}</strong>`;
}

// Prepara o conteúdo e dispara a impressão
function imprimirCupom() {
    if (listaItens.length === 0) {
        alert("Adicione pelo menos um item antes de imprimir.");
        return;
    }

    const printArea = document.getElementById('print-area');
    const dataAtual = new Date().toLocaleString('pt-BR');
    
    let subtotal = 0;
    let totalDescontos = 0;
    let itensHtml = '';

    // Monta a lista de itens para o cupom
    listaItens.forEach(item => {
        subtotal += item.valor;
        itensHtml += `<div class="item-impresso"><span>${item.nome}</span><span>${item.valor.toFixed(2)}</span></div>`;
    });

    // Monta a lista de descontos para o cupom
    listaDescontos.forEach(desc => {
        totalDescontos += desc.valor;
        itensHtml += `<div class="item-impresso"><span>DESC: ${desc.nome}</span><span>-${desc.valor.toFixed(2)}</span></div>`;
    });

    const totalFinal = subtotal - totalDescontos;

    // Estrutura final do cupom 58mm
    printArea.innerHTML = `
        <div class="data-impresso">${dataAtual}</div>
        <h2>CUPOM DE VENDA</h2>
        ${itensHtml}
        <div class="total-impresso">
            <span><strong>TOTAL FINAL</strong></span>
            <span><strong>R$ ${totalFinal.toFixed(2)}</strong></span>
        </div>
        <div style="text-align:center; margin-top:10px; font-size:10px;">*** OBRIGADO! ***</div>
    `;

    window.print();
}

// Reseta toda a calculadora
function limparTudo() {
    listaItens = [];
    listaDescontos = [];
    document.getElementById('listaVenda').innerHTML = '';
    document.getElementById('totalFinal').innerHTML = '<strong>Total: R$ 0,00</strong>';
    document.getElementById('print-area').innerHTML = '';
}