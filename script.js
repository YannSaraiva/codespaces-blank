// Validação simples e feedback do formulário

document.getElementById('formContato').addEventListener('submit', function (e) {
  e.preventDefault();

  const nome = document.getElementById('nome').value.trim();
  const email = document.getElementById('email').value.trim();
  const mensagem = document.getElementById('mensagem');

  if (nome === '' || email === '') {
    mensagem.textContent = 'Por favor, preencha todos os campos.';
    mensagem.classList.remove('text-success');
    mensagem.classList.add('text-danger');
    return;
  }

  mensagem.textContent = `Obrigado, ${nome}! Em breve entraremos em contato via e-mail.`;
  mensagem.classList.remove('text-danger');
  mensagem.classList.add('text-success');

  // Limpa o formulário
  this.reset();
});
