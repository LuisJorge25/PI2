const usuario = JSON.parse(localStorage.getItem('usuarioLogado'));
const emprestimos = JSON.parse(localStorage.getItem('emprestimos') || '[]');
const livros = JSON.parse(localStorage.getItem('livros') || '[]');

function salvarEmprestimos(dados) {
  localStorage.setItem('emprestimos', JSON.stringify(dados));
  localStorage.setItem('livros', JSON.stringify(livros));
}

function devolver(index) {
  const item = emprestimos[index];
  if (!item.devolvido) {
    item.devolvido = true;
    const livro = livros.find(l => l.titulo === item.titulo);
    livro.emprestados--;
    salvarEmprestimos(emprestimos);
    renderHistorico();
  }
}

function renderHistorico() {
  const container = document.getElementById('historico');
  container.innerHTML = '';
  emprestimos
    .filter(e => e.usuario === usuario.email)
    .forEach((e, i) => {
      const div = document.createElement('div');
      div.innerHTML = `
        <p><strong>${e.titulo}</strong> -{e.data}</p>
        <p>Status: ${e.devolvido} ? 'Devolvido' : 'Em aberto'</p>{!${e.devolvido} ? <button onclick="devolver(${i})">Devolver</button> : ''}
        <hr>
      `;
      container.appendChild(div);
    });
}

renderHistorico();