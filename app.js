//O principal objetivo deste desafio é fortalecer suas habilidades em lógica de programação. Aqui você deverá desenvolver a lógica para resolver o problema.
let amigos = [];

// Função para adicionar amigo
function adicionarAmigo() {
    const input = document.getElementById("amigo");
    const nome = input.value.trim();

    // Validação
    if (nome === "") {
        alert("Por favor, insira um nome.");
        return;
    }

    // Adiciona ao array
    amigos.push(nome);

    // Limpa o campo
    input.value = "";

    // Atualiza a lista na tela
    atualizarLista();
}

// Função para atualizar a lista de amigos na interface
function atualizarLista() {
    const lista = document.getElementById("listaAmigos");
    lista.innerHTML = ""; // Limpa a lista

    // Percorre o array e adiciona cada nome como <li>
    for (let i = 0; i < amigos.length; i++) {
        const item = document.createElement("li");
        item.textContent = amigos[i];
        lista.appendChild(item);
    }
}

// Função para sortear um amigo
function sortearAmigo() {
    const resultado = document.getElementById("resultado");

    // Verifica se há amigos
    if (amigos.length === 0) {
        alert("Nenhum amigo para sortear !");
        return;
    }

    // Gera um índice aleatório
    const indice = Math.floor(Math.random() * amigos.length);
    const sorteado = amigos[indice];

    resultado.innerHTML = `O amigo secreto sorteado é: <strong>${sorteado}</strong>`;
}
