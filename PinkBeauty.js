document.getElementById('formCadastro').addEventListener('submit', function(e) {
  e.preventDefault();

  const nome = document.getElementById('nome').value;
  const email = document.getElementById('email').value;

  const mensagem = document.getElementById('mensagem');
  mensagem.textContent = `🎉 Obrigada, ${nome}! Seu cadastro foi realizado com sucesso.`;
  mensagem.style.color = '#ff3385';

  // Limpa o formulário
  this.reset();
});
