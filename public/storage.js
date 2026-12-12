// storage.js
// Guarda atletas e partidas no localStorage do navegador,
// substituindo o servidor Node/SQLite para o site funcionar no GitHub Pages.
const Storage = (function () {
    const KEY_ATLETAS = 'pingpong_atletas';
    const KEY_PARTIDAS = 'pingpong_partidas';

    function ler(chave) {
        try {
            return JSON.parse(localStorage.getItem(chave)) || [];
        } catch (e) {
            return [];
        }
    }

    function salvar(chave, lista) {
        localStorage.setItem(chave, JSON.stringify(lista));
    }

    function adicionar(chave, item) {
        const lista = ler(chave);
        item.id = lista.length ? lista[lista.length - 1].id + 1 : 1;
        item.criadoEm = new Date().toISOString();
        lista.push(item);
        salvar(chave, lista);
        return item;
    }

    return {
        getAtletas: () => ler(KEY_ATLETAS),
        addAtleta: (atleta) => adicionar(KEY_ATLETAS, atleta),
        getPartidas: () => ler(KEY_PARTIDAS),
        addPartida: (partida) => adicionar(KEY_PARTIDAS, partida)
    };
})();
