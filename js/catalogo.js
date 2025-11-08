function getLivros() {
  return JSON.parse(localStorage.getItem('livros') || '[]');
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

    card.appendChild(img);
    card.appendChild(content);
    lista.appendChild(card);
  }
});
}

window.onload = listarLivros;