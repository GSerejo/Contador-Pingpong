document.addEventListener('DOMContentLoaded', function() {
    const partidasContainer = document.getElementById('partidas-container');

    async function fetchPartidas() {
        try {
            return Storage.getPartidas(); // Partidas salvas no navegador
        } catch (error) {
            console.error('Erro:', error);
            return [];
        }
    }

    async function displayPartidas() {
        const partidas = await fetchPartidas();
        partidasContainer.innerHTML = ''; // Limpar o conteúdo anterior

        if (partidas.length === 0) {
            partidasContainer.innerHTML = '<p>Nenhuma partida registrada ainda.</p>';
            return;
        }

        partidas.forEach(partida => {
            const partidaElement = document.createElement('div');
            partidaElement.classList.add('partida');

            // Exibir os dados da partida conforme necessário
            partidaElement.innerHTML = `
                <h2>${partida.equipe1.jogador1.nome} vs ${partida.equipe2.jogador1.nome}</h2>
                <p>Modo: ${partida.modo}</p>
                <p>Vencedor: ${partida.vencedor}</p>
                <p>Pontuação: ${partida.pontuacao.equipe1} x ${partida.pontuacao.equipe2}</p>
            `;
            
            partidasContainer.appendChild(partidaElement);
        });
    }

    displayPartidas(); // Chama a função para exibir as partidas ao carregar a página
});
