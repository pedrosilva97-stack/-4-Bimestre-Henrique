

const formulario = document.getElementById("formTorcedor");
const lista = document.getElementById("listaTorcedores");
const mensagem = document.getElementById("mensagem");
const contador = document.getElementById("contador");
const campoBusca = document.getElementById("campoBusca");

// Array para guardar os torcedores durante o uso da página
let torcedores = [];

function mostrarMensagem(texto, tipo) {
    if (tipo === "sucesso") {
        mensagem.innerHTML = `<div class="msg-sucesso">${texto}</div>`;
    } else {
        mensagem.innerHTML = `<div class="msg-erro">${texto}</div>`;
    }
}

function validarFormulario(nome, email) {
    if (nome.length < 3) {
        mostrarMensagem("Digite um nome com pelo menos 3 letras.", "erro");
        return false;
    }

    if (email === "" || !email.includes("@") || !email.includes(".")) {
        mostrarMensagem("Digite um e-mail válido.", "erro");
        return false;
    }

    for (let i = 0; i < torcedores.length; i++) {
        if (torcedores[i].email.toLowerCase() === email.toLowerCase()) {
            mostrarMensagem("Este e-mail já está cadastrado.", "erro");
            return false;
        }
    }

    return true;
}

formulario.addEventListener("submit", function(event) {
    event.preventDefault();

    const nome = document.getElementById("nome").value.trim();
    const email = document.getElementById("email").value.trim();

    if (!validarFormulario(nome, email)) {
        return;
    }

    const novoTorcedor = {
        nome: nome,
        email: email
    };

    torcedores.push(novoTorcedor);
    atualizarLista();
    mostrarMensagem("Torcedor cadastrado com sucesso!", "sucesso");
    formulario.reset();
});

campoBusca.addEventListener("input", function() {
    atualizarLista();
});

function atualizarLista() {
    const termoBusca = campoBusca.value.trim().toLowerCase();
    lista.innerHTML = "";
    contador.textContent = torcedores.length + " torcedor(es)";

    if (torcedores.length === 0) {
        lista.innerHTML = "<p class='text-secondary'>Ainda não há torcedores cadastrados.</p>";
        return;
    }

    let encontrouAlgum = false;

    for (let i = 0; i < torcedores.length; i++) {
        const nomeAtual = torcedores[i].nome.toLowerCase();

        if (termoBusca === "" || nomeAtual.includes(termoBusca)) {
            encontrouAlgum = true;
            lista.innerHTML += `
                <div class="torcedor-item">
                    <div>
                        <strong>${torcedores[i].nome}</strong>
                        <p>${torcedores[i].email}</p>
                    </div>
                    <button class="btn btn-sm btn-outline-danger" onclick="removerTorcedor(${i})">
                        Remover
                    </button>
                </div>
            `;
        }
    }

    if (!encontrouAlgum) {
        lista.innerHTML = "<p class='text-secondary'>Nenhum torcedor encontrado com esse nome.</p>";
    }
}

function removerTorcedor(indice) {
    torcedores.splice(indice, 1);
    atualizarLista();
    mostrarMensagem("Torcedor removido da lista.", "sucesso");
}

atualizarLista();
