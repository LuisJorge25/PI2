const usuario = JSON.parse(localStorage.getItem('usuarioLogado'));
if (!usuario) window.location.href = 'login.html';
const isAdmin = usuario.tipo === 'admin';

if (isAdmin) {
  document.getElementById('cadastro').style.display = 'block';
}

function logout() {
  localStorage.removeItem('usuarioLogado');
  window.location.href = 'index.html';
}

function getLivros() {
  return JSON.parse(localStorage.getItem('livros') || '[]');
}

function salvarLivros(livros) {
  localStorage.setItem('livros', JSON.stringify(livros));
}

function cadastrarLivro() {
  if (!isAdmin) return alert('Apenas administradores podem cadastrar livros.');const titulo = document.getElementById('titulo').value.trim();
  const autor = document.getElementById('autor').value.trim();
  const resumo = document.getElementById('resumo').value.trim();
  const exemplares = document.getElementById('exemplares').value;
  const imagem = document.getElementById('imagem').value.trim();

  const livros = getLivros();
  livros.push({ titulo, autor, resumo, exemplares: Number(exemplares), emprestados: 0, imagem });
  salvarLivros(livros);
  document.querySelector('form').reset();
  listarLivros();
}

function removerLivro(index) {
  if (!isAdmin) return alert('Apenas administradores podem remover livros.');

  const livros = getLivros();
  livros.splice(index, 1);
  salvarLivros(livros);
  listarLivros();
}

function toggleResumo(button) {
  const resumo = button.nextElementSibling;
  const mostrando = resumo.style.display === 'block';
  resumo.style.display = mostrando ? 'none' : 'block';
  button.textContent = mostrando ? 'Ver Resumo' : 'Ocultar Resumo';
}

function listarLivros() {
  const busca = document.getElementById('busca').value.toLowerCase();
  const livros = getLivros();
  const lista = document.getElementById('listaLivros');
  lista.innerHTML = '';

  livros.forEach((livro, i) => {
    if (livro.titulo.toLowerCase().includes(busca)) {const card = document.createElement('div');
    card.className = 'card';

    const img = document.createElement('img');
    img.src = livro.imagem || 'https://via.placeholder.com/100x140?text=Livro';

    const content = document.createElement('div');
    content.className = 'card-content';
    content.innerHTML = `
      <h3>${livro.titulo}</h3>
      <p><strong>Autor:</strong> ${livro.autor}</p>
      <p><strong>Exemplares:</strong> ${livro.exemplares}</p>
      <button onclick="toggleResumo(this)">Ver Resumo</button>
      <p class="resumo"><strong>Resumo:</strong> ${livro.resumo}</p>
    `;

    if (isAdmin) {
      const btnRemove = document.createElement('button');
      btnRemove.textContent = 'Remover';
      btnRemove.onclick = () => removerLivro(i);
      content.appendChild(btnRemove);
    }

    card.appendChild(img);
    card.appendChild(content);
    lista.appendChild(card);
  }
});
}

window.onload = listarLivros;