// cadastro.js

document.getElementById('cadastro-form').addEventListener('submit', function(event) {
    event.preventDefault(); // Impede o comportamento padrão do formulário

    // Coleta os valores dos campos de entrada
    var nome = document.getElementById('nome').value;
    var pais = document.getElementById('pais').value;

    // Verifica se os campos não estão vazios antes de enviar
    if (nome === '' || pais === '') {
        alert('Por favor, preencha todos os campos.');
        return;
    }

    // Desativar o botão de envio
    var submitButton = document.querySelector('button[type="submit"]');
    submitButton.disabled = true;
    submitButton.textContent = 'Enviando...';

    // Salva o atleta no navegador (localStorage)
    try {
        Storage.addAtleta({ nome: nome, pais: pais });
        alert('Cadastro realizado com sucesso: ' + nome);
        document.getElementById('cadastro-form').reset(); // Limpa o formulário
    } catch (error) {
        console.error('Erro:', error);
        alert('Ocorreu um erro ao cadastrar. Por favor, tente novamente.');
    } finally {
        submitButton.disabled = false;
        submitButton.textContent = 'Cadastrar';
    }
});

