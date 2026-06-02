/* Avaliações - TechStore PCs
 * Renderiza avaliações fictícias para cada PC.
 */
(function () {
  'use strict';

  const KEY_SESSION = 'techstore_session';
  const KEY_CART = 'techstore_cart';

  if (!localStorage.getItem(KEY_SESSION)) {
    window.location.href = 'login.html';
    return;
  }

  const PRODUTOS = [
    { id: 1, nome: 'PC Starter' },
    { id: 2, nome: 'PC Mediano' },
    { id: 3, nome: 'PC Office' },
    { id: 4, nome: 'PC High End' }
  ];

  const AVALIACOES = {
    1: [
      { estrelas: 5, comentario: 'Excelente custo-benefício para começar nos jogos.', autor: 'Carlos' },
      { estrelas: 4, comentario: 'Roda os jogos competitivos sem problema, recomendo!', autor: 'Ana' },
      { estrelas: 5, comentario: 'Chegou rápido e muito bem montado.', autor: 'Lucas' },
      { estrelas: 4, comentario: 'Atende muito bem para estudos e jogos leves.', autor: 'Mariana' },
      { estrelas: 5, comentario: 'Ótimo PC de entrada, suporte da loja nota 10.', autor: 'Rafael' }
    ],
    2: [
      { estrelas: 5, comentario: 'Roda tudo no alto a 1080p, máquina excelente!', autor: 'Pedro' },
      { estrelas: 5, comentario: 'A RX 6600 surpreendeu, jogos modernos lisos.', autor: 'Júlia' },
      { estrelas: 4, comentario: 'Muito bom, só achei o cooler um pouco barulhento.', autor: 'Fernando' },
      { estrelas: 5, comentario: 'Custo-benefício imbatível nessa faixa.', autor: 'Bianca' },
      { estrelas: 5, comentario: 'Setup gamer dos sonhos, super recomendo!', autor: 'Diego' }
    ],
    3: [
      { estrelas: 5, comentario: 'Perfeito para home office, rápido e silencioso.', autor: 'Patrícia' },
      { estrelas: 5, comentario: 'Liga em segundos, ideal para trabalho.', autor: 'Roberto' },
      { estrelas: 4, comentario: 'Atende tudo do escritório com folga.', autor: 'Camila' },
      { estrelas: 5, comentario: 'Ótimo PC corporativo, comprei 3 para a empresa.', autor: 'Marcos' },
      { estrelas: 4, comentario: 'Excelente para planilhas e videoconferência.', autor: 'Letícia' }
    ],
    4: [
      { estrelas: 5, comentario: 'Monstro! Roda tudo em 4K ultra sem suar.', autor: 'André' },
      { estrelas: 5, comentario: 'A RTX 4070 Super é simplesmente fenomenal.', autor: 'Beatriz' },
      { estrelas: 5, comentario: 'Investimento que vale cada centavo, perfeito.', autor: 'Gustavo' },
      { estrelas: 5, comentario: 'Para edição de vídeo e jogos pesados, top!', autor: 'Larissa' },
      { estrelas: 5, comentario: 'Melhor compra que já fiz, máquina absurda.', autor: 'Thiago' }
    ]
  };

  function estrelasHTML(qtd) {
    let html = '';
    for (let i = 1; i <= 5; i++) {
      html += i <= qtd ? '★' : '<span class="vazia">★</span>';
    }
    return html;
  }

  function media(arr) {
    if (!arr.length) return 0;
    const s = arr.reduce((a, b) => a + b.estrelas, 0);
    return (s / arr.length).toFixed(1);
  }

  function render(filtroId) {
    const container = document.getElementById('listaAvaliacoes');
    container.innerHTML = '';

    const lista = filtroId === 'todos'
      ? PRODUTOS
      : PRODUTOS.filter(p => String(p.id) === String(filtroId));

    lista.forEach(produto => {
      const avs = AVALIACOES[produto.id] || [];
      const bloco = document.createElement('section');
      bloco.className = 'produto-bloco';
      bloco.innerHTML = `
        <h2>${produto.nome}</h2>
        <div class="produto-media">Média: ${media(avs)} / 5 • ${avs.length} avaliações</div>
        <div class="avaliacoes-grid">
          ${avs.map(a => `
            <div class="avaliacao">
              <div class="estrelas">${estrelasHTML(a.estrelas)}</div>
              <p class="comentario">"${a.comentario}"</p>
              <div class="autor">${a.autor}</div>
            </div>
          `).join('')}
        </div>
      `;
      container.appendChild(bloco);
    });
  }

  function atualizarBadge() {
    let cart = [];
    try { cart = JSON.parse(localStorage.getItem(KEY_CART) || '[]'); } catch (e) {}
    const total = cart.reduce((s, i) => s + (i.quantidade || 0), 0);
    const badge = document.getElementById('cartCount');
    if (badge) badge.textContent = String(total);
  }

  function sair(e) {
    e.preventDefault();
    if (confirm('Deseja realmente sair?')) {
      localStorage.removeItem(KEY_SESSION);
      window.location.href = 'login.html';
    }
  }

  const filtro = document.getElementById('filtroProduto');

  // Pré-seleciona via query string (?produto=ID)
  const params = new URLSearchParams(window.location.search);
  const produtoParam = params.get('produto');
  if (produtoParam && ['1', '2', '3', '4'].includes(produtoParam)) {
    filtro.value = produtoParam;
  }

  filtro.addEventListener('change', () => render(filtro.value));
  document.getElementById('btnSair').addEventListener('click', sair);

  render(filtro.value);
  atualizarBadge();
})();
