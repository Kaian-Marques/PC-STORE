/* Index - TechStore PCs
 * Listagem de produtos, adicionar ao carrinho, navegação para avaliações.
 */
(function () {
  'use strict';

  const KEY_SESSION = 'techstore_session';
  const KEY_CART = 'techstore_cart';

  // Guard: exige login
  if (!localStorage.getItem(KEY_SESSION)) {
    window.location.href = 'login.html';
    return;
  }

  // Catálogo (também usado em carrinho.js e avaliacoes.js)
  const PRODUTOS = [
    {
      id: 1,
      nome: 'PC Starter',
      preco: 1899,
      cor: '#3b82f6',
      config: ['Ryzen 3 3200G', '16GB DDR4', 'SSD 480GB']
    },
    {
      id: 2,
      nome: 'PC Mediano',
      preco: 3499,
      cor: '#8b5cf6',
      config: ['Ryzen 5 5600', 'RX 6600', '16GB DDR4', 'SSD NVMe 1TB']
    },
    {
      id: 3,
      nome: 'PC Office',
      preco: 2299,
      cor: '#10b981',
      config: ['Intel Core i3-12100', '16GB DDR4', 'SSD 500GB']
    },
    {
      id: 4,
      nome: 'PC High End',
      preco: 8999,
      cor: '#ef4444',
      config: ['Ryzen 7 7800X3D', 'RTX 4070 Super', '32GB DDR5', 'SSD NVMe 2TB']
    }
  ];

  function formatBRL(v) {
    return 'R$ ' + v.toFixed(2).replace('.', ',').replace(/\B(?=(\d{3})+(?!\d))/g, '.');
  }

  function getCart() {
    try { return JSON.parse(localStorage.getItem(KEY_CART) || '[]'); }
    catch (e) { return []; }
  }
  function saveCart(c) { localStorage.setItem(KEY_CART, JSON.stringify(c)); }

  function atualizarBadge() {
    const cart = getCart();
    const total = cart.reduce((s, i) => s + i.quantidade, 0);
    const badge = document.getElementById('cartCount');
    if (badge) badge.textContent = String(total);
  }

  function svgPC(cor) {
    return `
      <svg viewBox="0 0 200 160" xmlns="http://www.w3.org/2000/svg">
        <rect x="40" y="20" width="120" height="120" rx="8" fill="#0a0a0a" stroke="${cor}" stroke-width="2"/>
        <rect x="55" y="35" width="90" height="6" rx="2" fill="${cor}" opacity="0.7"/>
        <circle cx="60" cy="55" r="3" fill="${cor}"/>
        <circle cx="72" cy="55" r="3" fill="#fbbf24"/>
        <rect x="55" y="70" width="90" height="40" rx="4" fill="#1f2937" stroke="${cor}" stroke-width="1"/>
        <text x="100" y="95" text-anchor="middle" fill="${cor}" font-size="12" font-family="monospace" font-weight="bold">PC</text>
        <rect x="55" y="120" width="90" height="8" rx="2" fill="${cor}" opacity="0.4"/>
        <rect x="10" y="140" width="180" height="6" rx="3" fill="${cor}" opacity="0.3"/>
      </svg>
    `;
  }

  function adicionarAoCarrinho(produto) {
    const cart = getCart();
    const existente = cart.find(i => i.id === produto.id);
    if (existente) {
      existente.quantidade += 1;
    } else {
      cart.push({
        id: produto.id,
        nome: produto.nome,
        preco: produto.preco,
        cor: produto.cor,
        config: produto.config,
        quantidade: 1
      });
    }
    saveCart(cart);
    atualizarBadge();
    showToast(`${produto.nome} adicionado ao carrinho!`);
  }

  function showToast(msg) {
    const t = document.getElementById('toast');
    if (!t) return;
    t.textContent = msg;
    t.classList.add('show');
    clearTimeout(showToast._h);
    showToast._h = setTimeout(() => t.classList.remove('show'), 2200);
  }

  function renderProdutos() {
    const container = document.getElementById('listaProdutos');
    container.innerHTML = '';

    PRODUTOS.forEach(p => {
      const card = document.createElement('article');
      card.className = 'card-produto';
      card.innerHTML = `
        <div class="card-imagem">${svgPC(p.cor)}</div>
        <div class="card-corpo">
          <h3>${p.nome}</h3>
          <div class="card-preco">${formatBRL(p.preco)}</div>
          <ul class="card-config">
            ${p.config.map(c => `<li>${c}</li>`).join('')}
          </ul>
          <div class="card-actions">
            <button class="btn btn-primary" data-acao="add">Adicionar ao Carrinho</button>
            <a class="btn btn-secondary" href="avaliacoes.html?produto=${p.id}">Ver Avaliações</a>
          </div>
        </div>
      `;
      card.querySelector('[data-acao="add"]').addEventListener('click', () => adicionarAoCarrinho(p));
      container.appendChild(card);
    });
  }

  function sair(e) {
    e.preventDefault();
    if (confirm('Deseja realmente sair?')) {
      localStorage.removeItem(KEY_SESSION);
      window.location.href = 'login.html';
    }
  }

  document.getElementById('btnSair').addEventListener('click', sair);
  renderProdutos();
  atualizarBadge();
})();
