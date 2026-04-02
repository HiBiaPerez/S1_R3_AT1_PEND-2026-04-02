// Onde vou fazer uma requisição
const API_PRODUTOS = "http://localhost:3000/produtos";
const API_CATEGORIAS = "http://localhost:3000/categorias";

// Capturando formulário: Para criar ou editar
const form = document.getElementById("formProduto");
// Capturando a lista: # busca o ID, (.) é para classe. Imprimi os produtos para o usuário ver
const lista = document.querySelector("#listaProdutos");
// Botão cancelar, para limpar os campos:
const btnCancelar = document.getElementById("btnCancelar");

let editandoProd;

// Fazer uma função que vai carregar os produtos:
async function carregarProdutos() {
    const response = await fetch(API_PRODUTOS);
    // Transformar a resposta em Json:
    const produtos = await response.json();

    lista.innerHTML= "";

    produtos.forEach((produto) => {
        const card = document.createElement("div");
        card.classList.add("card");

        card.innerHTML = `
            <h3>${produto.nome}</h3>
            <p>${produto.descricao || "Sem descrição"}</p>
            <p>${produto.marca || "-"}</p>
            <p>${produto.modelo || "-"}</p>
            <p>${produto.quantidade_estoque}</p>
            <p>${produto.preco}</p>
            <div class="actions">
                <button class="btn edit">Editar</button>
                <button class="btn delete">Excluir</button>
            </div>
        `;

        card.querySelector(".edit").addEventListener("click", () => {
            editarProduto(produto.id)
        })

        // Aqui estamos chamando a função, quando clicamos o botão: Se chamar a função "deletarProduto" lá em baixo, não dá certo
        card.querySelector(".delete").addEventListener("click", () => {
            deletarProduto(produto.id)
        })

        lista.appendChild(card)
    })
}

async function carregarCategorias() {
    const response = await fetch(API_CATEGORIAS);
    // Transformar a resposta em Json:
    const categorias = await response.json();

    const select = document.getElementById("categoria");
    // A primeiro opção vai ser "Selecione uma categoria"
    // select.innerHTML = `<option value="">Selecione uma categoria</option>`

    categorias.forEach((categoria) => {
        const option = document.createElement("option");
        option.value = categoria.id;
        option.textContent = categoria.nome;

        select.appendChild(option)
     })
}

async function editarProduto(id) {
    const res = await fetch(API_PRODUTOS)
    const produtos = await res.json();

    // (.find)--> Vai procurar o produto na lista
    const produto = produtos.find((p) => {
        return p.id === id;
    })
    
    document.getElementById("nome").value = produto.nome
    document.getElementById("descricao").value = produto.descricao
    document.getElementById("preco").value = produto.preco
    document.getElementById("quantidade").value = produto.quantidade_estoque
    document.getElementById("marca").value = produto.marca
    document.getElementById("modelo").value = produto.modelo
    document.getElementById("garantia").value = produto.garantia_meses
    document.getElementById("categoria").value = produto.categoria_id

// O id está no parêmetro da variável "editarProduto":
    editandoProd = id

}

async function deletarProduto(id) {
    if (!confirm("Tem certeza que deseja excluir esse produto?")) return;
    const response = await fetch(`http://localhost:3000/produtos/${id}`, {
        method: "DELETE"
    })

    // Para meio que recarregar os produtos e aparecer os produtos, sem o que eu exclui:
    carregarProdutos()
}

form.addEventListener("submit", async (e) => {
    e.preventDefault();

    // Para criar um produto, precisa enviar para o Back-End as informações:
    const produto = {
        nome: document.getElementById("nome").value,
        descricao: document.getElementById("descricao").value,
        preco: Number(document.getElementById("preco").value),
        quantidade_estoque: Number(document.getElementById("quantidade").value),
        status: 1,
        destaque: 0,
        marca: document.getElementById("marca").value,
        modelo: document.getElementById("modelo").value,
        garantia_meses: Number(document.getElementById("garantia").value),
        categoria_id: Number(document.getElementById("categoria").value)
    }


    await fetch(API_PRODUTOS, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(produto)
    })

    if (editandoProd) {
        await fetch(`http://localhost:3000/produtos/${editandoProd}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(produto)
    })
    }

    form.reset();
    carregarProdutos();
})

carregarProdutos();
carregarCategorias();
