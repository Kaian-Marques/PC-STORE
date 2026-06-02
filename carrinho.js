/* Carrinho - TechStore PCs
 * Gerencia itens, quantidades, totais. Persistido em localStorage.
 */
(function () {
  'use strict';

  const KEY_SESSION = 'techstore_session';
  const KEY_CART = 'techstore_cart';

  if (!localStorage.getItem(KEY_SESSION)) {
    window.location.href = 'login.html';
    return;
  }

  function getCart() {
    try { return JSON.parse(localStorage.getItem(KEY_CART) || '[]'); }
    catch (e) { return []; }
  }
  function saveCart(c) { localStorage.setItem(KEY_CART, JSON.stringify(c)); }

  function formatBRL(v) {
    return 'R$ ' + v.toFixed(2).replace('.', ',').replace(/\B(?=(\d{3})+(?!\d))/g, '.');
  }

  function svgPC(cor) {
    return `
      <svg viewBox="0 0 200 160" xmlns="http://www.w3.org/2000/svg">
        <rect x="40" y="20" width="120" height="120" rx="8" fill="#0a0a0a" stroke="${cor}" stroke-width="2"/>
        <rect x="55" y="70" width="90" height="40" rx="4" fill="#1f2937" stroke="${cor}" stroke-width="1"/>
        <text x="100" y="95" text-anchor="middle" fill="${cor}" font-size="12" font-family="monospace" font-weight="bold">PC</text>
      </svg>
    `;
  }

  function showToast(msg) {
    const t = document.getElementById('toast');
    if (!t) return;
    t.textContent = msg;
    t.classList.add('show');
    clearTimeout(showToast._h);
    showToast._h = setTimeout(() => t.classList.remove('show'), 2000);
  }

  function alterarQtd(id, delta) {
    const cart = getCart();
    const item = cart.find(i => i.id === id);
    if (!item) return;
    item.quantidade += delta;
    if (item.quantidade < 1) item.quantidade = 1;
    saveCart(cart);
    render();
  }

  function remover(id) {
    let cart = getCart();
    cart = cart.filter(i => i.id !== id);
    saveCart(cart);
    render();
    showToast('Item removido do carrinho.');
  }

  function render() {
    const cart = getCart();
    const lista = document.getElementById('listaCarrinho');
    const elTotalItens = document.getElementById('totalItens');
    const elSubtotal = document.getElementById('subtotal');
    const elTotal = document.getElementById('total');
    const elBadge = document.getElementById('cartCount');

    lista.innerHTML = '';

    if (cart.length === 0) {
      lista.innerHTML = `
        <div class="empty-cart">
          <h3>Seu carrinho está vazio</h3>
          <p>Volte à página inicial e escolha o PC ideal para você.</p>
        </div>
      `;
    } else {
      cart.forEach(item => {
        const div = document.createElement('div');
        div.className = 'cart-item';
        div.innerHTML = `
          <div class="cart-item-img">${svgPC(item.cor || '#60a5fa')}</div>
          <div class="cart-item-info">
            <h3>${item.nome}</h3>
            <p>${(item.config || []).join(' • ')}</p>
            <div class="cart-item-preco">${formatBRL(item.preco)}</div>
          </div>
          <div class="cart-item-controls">
            <div class="qtd-controls">
              <button class="qtd-btn" data-acao="menos" aria-label="Diminuir">−</button>
              <span class="qtd-value">${item.quantidade}</span>
              <button class="qtd-btn" data-acao="mais" aria-label="Aumentar">+</button>
            </div>
            <button class="btn-remover" data-acao="remover">Remover</button>
          </div>
        `;
        div.querySelector('[data-acao="menos"]').addEventListener('click', () => alterarQtd(item.id, -1));
        div.querySelector('[data-acao="mais"]').addEventListener('click', () => alterarQtd(item.id, +1));
        div.querySelector('[data-acao="remover"]').addEventListener('click', () => remover(item.id));
        lista.appendChild(div);
      });
    }

    const totalItens = cart.reduce((s, i) => s + i.quantidade, 0);
    const subtotal = cart.reduce((s, i) => s + i.preco * i.quantidade, 0);
    elTotalItens.textContent = String(totalItens);
    elSubtotal.textContent = formatBRL(subtotal);
    elTotal.textContent = formatBRL(subtotal);
    if (elBadge) elBadge.textContent = String(totalItens);
  }

  function finalizar() {
    const cart = getCart();
    if (cart.length === 0) {
      showToast('Adicione produtos antes de finalizar.');
      return;
    }
    const total = cart.reduce((s, i) => s + i.preco * i.quantidade, 0);
    alert('Compra finalizada com sucesso!\nValor total: ' +
      'R$ ' + total.toFixed(2).replace('.', ',') +
      '\n\nObrigado por comprar na TechStore PCs!');
    localStorage.removeItem(KEY_CART);
    render();
  }

  function sair(e) {
    e.preventDefault();
    if (confirm('Deseja realmente sair?')) {
      localStorage.removeItem(KEY_SESSION);
      window.location.href = 'login.html';
    }
  }

  document.getElementById('btnFinalizar').addEventListener('click', finalizar);
  document.getElementById('btnSair').addEventListener('click', sair);
  render();
})();
