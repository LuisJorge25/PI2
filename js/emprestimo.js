const livros = JSON.parse(localStorage.getItem('livros') || '[]');
const emprestimos = JSON.parse(localStorage.getItem('emprestimos') || '[]');

function salvarEmprestimos(dados) {
  localStorage.setItem('emprestimos', JSON.stringify(dados));
}

function emprestarLivro(index) {
  const livro = livros[index];
  const usuario = JSON.parse(localStorage.getItem('usuarioLogado'));

  if (livro.exemplares > (livro.emprestados || 0)) {
    livro.emprestados = (livro.emprestados || 0) + 1;
    emprestimos.push({
      usuario: usuario.email,
      titulo: livro.titulo,
      data: new Date().toLocaleDateString(),
      devolvido: false
    });
    localStorage.setItem('livros', JSON.stringify(livros));
    salvarEmprestimos(emprestimos);
    listarLivros();
    alert("Empréstimo realizado!");
  } else {
    alert("Livro indisponível.");
  }
}

function listarLivros() {
  const container = document.getElementById('listaLivros');
  container.innerHTML = '';
  livros.forEach((livro, i) => {
    const div = document.createElement('div');
    const disponiveis = livro.exemplares - (livro.emprestados || 0);
    div.innerHTML = `
      <h3>${livro.titulo}</h3>
      <p>Disponíveis: ${disponiveis}</p>
      <button onclick="emprestarLivro(i)"{disponiveis <= 0 ? 'disabled' : ''}>Emprestar</button>
    `;
    container.appendChild(div);
  });
}

listarLivros();