/* Login - TechStore PCs
 * Cadastro e autenticação simulados via localStorage.
 */
(function () {
  'use strict';

  const KEY_USERS = 'techstore_users';
  const KEY_SESSION = 'techstore_session';

  // Se já estiver logado, redireciona direto para a home
  if (localStorage.getItem(KEY_SESSION)) {
    window.location.href = 'index.html';
    return;
  }

  const form = document.getElementById('loginForm');
  const emailInput = document.getElementById('email');
  const senhaInput = document.getElementById('senha');
  const msgEl = document.getElementById('mensagem');
  const btnCriar = document.getElementById('btnCriar');

  function getUsers() {
    try {
      return JSON.parse(localStorage.getItem(KEY_USERS) || '[]');
    } catch (e) {
      return [];
    }
  }

  function saveUsers(list) {
    localStorage.setItem(KEY_USERS, JSON.stringify(list));
  }

  function showMessage(text, tipo) {
    msgEl.textContent = text;
    msgEl.className = 'mensagem ' + (tipo || '');
  }

  function validarEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  }

  function entrar(e) {
    e.preventDefault();
    const email = emailInput.value.trim().toLowerCase();
    const senha = senhaInput.value;

    if (!validarEmail(email)) { showMessage('Informe um e-mail válido.', 'erro'); return; }
    if (senha.length < 4) { showMessage('A senha deve ter ao menos 4 caracteres.', 'erro'); return; }

    const users = getUsers();
    const user = users.find(u => u.email === email);

    if (!user) { showMessage('Usuário não encontrado. Clique em "Criar Conta".', 'erro'); return; }
    if (user.senha !== senha) { showMessage('Senha incorreta.', 'erro'); return; }

    localStorage.setItem(KEY_SESSION, JSON.stringify({ email: user.email, loginAt: Date.now() }));
    showMessage('Login realizado! Redirecionando...', 'sucesso');
    setTimeout(() => { window.location.href = 'index.html'; }, 700);
  }

  function criarConta() {
    const email = emailInput.value.trim().toLowerCase();
    const senha = senhaInput.value;

    if (!validarEmail(email)) { showMessage('Informe um e-mail válido para cadastro.', 'erro'); return; }
    if (senha.length < 4) { showMessage('A senha deve ter ao menos 4 caracteres.', 'erro'); return; }

    const users = getUsers();
    if (users.some(u => u.email === email)) {
      showMessage('Este e-mail já está cadastrado. Faça login.', 'erro');
      return;
    }

    users.push({ email: email, senha: senha, criadoEm: Date.now() });
    saveUsers(users);

    // Login automático após cadastro
    localStorage.setItem(KEY_SESSION, JSON.stringify({ email: email, loginAt: Date.now() }));
    showMessage('Conta criada com sucesso! Redirecionando...', 'sucesso');
    setTimeout(() => { window.location.href = 'index.html'; }, 800);
  }

  form.addEventListener('submit', entrar);
  btnCriar.addEventListener('click', criarConta);
})();
