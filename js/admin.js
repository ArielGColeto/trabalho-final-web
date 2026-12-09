// ============================================================
// NEXGEN TECH - SISTEMA ADMINISTRATIVO
// Login, categorias, produtos, localStorage e indicadores.
// Projeto didático: não existe autenticação segura no servidor.
// ============================================================

//LOGIN - credenciais fictícias de demonstração
const usuarioValido = "admin";
const senhaValida = "1234";
const chaveSessao = "nexgen-usuario";

// Captura dos elementos do login e do painel
const usuario = document.getElementById("login-usuario");
const senha = document.getElementById("login-senha");
const formLogin = document.getElementById("form-login");
const msgLogin = document.getElementById("msg-login");
const painelAdmin = document.getElementById("painel-admin");
const telaLogin = document.getElementById("tela-login");
const usuarioLogado = document.getElementById("usuario-logado");
const btnSair = document.getElementById("btn-sair");
const msgErroStorage = document.getElementById("msg-erro-storage");

// Abre o painel e atualiza todos os dados exibidos.
function abrirPainel(nomeUsuario) {
    telaLogin.hidden = true;
    painelAdmin.hidden = false;
    usuarioLogado.textContent = nomeUsuario;
    carregarTabelas();
}

// O HTML usa required. O evento invalid permite mostrar também nossa mensagem.
formLogin.addEventListener("invalid", function () {
    msgLogin.textContent = "Preencha o usuário e a senha.";
}, true);

formLogin.addEventListener("submit", function (event) {
    event.preventDefault(); // Evita que o formulário recarregue a página

    const nomeUsuario = usuario.value.trim();
    if (nomeUsuario === "" || senha.value === "") {
        msgLogin.textContent = "Preencha o usuário e a senha.";
        return;
    }

    if (usuarioValido === nomeUsuario && senhaValida === senha.value) {
        // Salva somente o usuário na sessão, nunca a senha.
        sessionStorage.setItem(chaveSessao, nomeUsuario);
        abrirPainel(nomeUsuario);
        formLogin.reset();
        msgLogin.textContent = "";
    } else {
        msgLogin.textContent = "Usuário ou senha incorretos.";
    }
});

// Logout: remove somente a sessão e conserva os cadastros.
btnSair.addEventListener("click", function () {
    sessionStorage.removeItem(chaveSessao);
    painelAdmin.hidden = true;
    telaLogin.hidden = false;
    usuarioLogado.textContent = "";
    formLogin.reset();
    msgLogin.textContent = "";
    limparFormCategoria();
    limparFormProduto();
    msgCategoria.textContent = "";
    msgProduto.textContent = "";
});

// Verificação didática também nas ações administrativas.
function estaLogado() {
    return sessionStorage.getItem(chaveSessao) === usuarioValido;
}

// CAPTURA DOS ELEMENTOS DOS CADASTROS
// Categorias (entidade de apoio)
const formCategoria = document.getElementById("form-categoria");
const catId = document.getElementById("cat-id");
const catCodigo = document.getElementById("cat-codigo");
const catNome = document.getElementById("cat-nome");
const catDescricao = document.getElementById("cat-descricao");
const btnCancelarCat = document.getElementById("btn-cancelar-cat");
const msgCategoria = document.getElementById("msg-categoria");
const tabelaCategorias = document.getElementById("tabela-categorias");
const vazioCategorias = document.getElementById("vazio-categorias");

// Produtos (entidade principal)
const formProduto = document.getElementById("form-produto");
const prodId = document.getElementById("prod-id");
const prodCodigo = document.getElementById("prod-codigo");
const prodNome = document.getElementById("prod-nome");
const prodCategoria = document.getElementById("prod-categoria");
const prodDescricao = document.getElementById("prod-descricao");
const prodPreco = document.getElementById("prod-preco");
const prodEstoque = document.getElementById("prod-estoque");
const prodPlataforma = document.getElementById("prod-plataforma");
const prodStatus = document.getElementById("prod-status");
const btnCancelarProd = document.getElementById("btn-cancelar-prod");
const msgProduto = document.getElementById("msg-produto");
const tabelaProdutos = document.getElementById("tabela-produtos");
const vazioProdutos = document.getElementById("vazio-produtos");

// Indicadores do painel
const indTotalProdutos = document.getElementById("ind-total-produtos");
const indTotalCategorias = document.getElementById("ind-total-categorias");
const indDisponiveis = document.getElementById("ind-disponiveis");

// PERSISTÊNCIA DOS DADOS
// Estas mesmas chaves deverão ser usadas no site.js.
const chaveCategorias = "nexgen-categorias";
const chaveProdutos = "nexgen-produtos";
let categorias = [];
let produtos = [];
let erroStorageCategorias = false;
let erroStorageProdutos = false;

// null significa que estamos cadastrando; um objeto significa edição.
let categoriaEmEdicao = null;
let produtoEmEdicao = null;

// Recupera os arrays. Se a chave ainda não existe, retorna um array vazio.
// JSON.parse transforma o texto JSON em dados JavaScript.
function lerDados(chave) {
    const dados = localStorage.getItem(chave);
    if (dados === null) {
        return [];
    }
    const lista = JSON.parse(dados);
    // Array.isArray verifica se o conteúdo é realmente uma lista.
    // Um JSON válido não é necessariamente um array de objetos.
    if (!Array.isArray(lista)) {
        throw new Error("O conteúdo armazenado não é uma lista.");
    }
    // typeof confere o tipo de dado; isSafeInteger confere se o ID é um inteiro válido.
    for (let registro of lista) {
        if (registro === null || typeof registro !== "object" ||
            !Number.isSafeInteger(registro.id) || registro.id < 1 ||
            typeof registro.codigo !== "string" ||
            typeof registro.nome !== "string" ||
            typeof registro.descricao !== "string") {
            throw new Error("Registro inválido no armazenamento.");
        }
    }
    return lista;
}

// Cada leitura tem tratamento separado: um erro não apaga os dados existentes.
try {
    categorias = lerDados(chaveCategorias);
} catch (erro) {
    erroStorageCategorias = true;
    msgErroStorage.textContent = "Erro ao recuperar categorias. Os dados não foram apagados.";
}

try {
    produtos = lerDados(chaveProdutos);
    for (let produto of produtos) {
        if (!Number.isSafeInteger(produto.categoriaId) ||
            !Number.isFinite(produto.preco) || !Number.isInteger(produto.estoque) ||
            typeof produto.plataforma !== "string" || typeof produto.status !== "string") {
            throw new Error("Produto inválido no armazenamento.");
        }
    }
} catch (erro) {
    produtos = [];
    erroStorageProdutos = true;
    msgErroStorage.textContent += " Erro ao recuperar produtos. Os dados não foram apagados.";
}

// JSON.stringify transforma a lista em texto para salvar no navegador.
// A função retorna true se conseguiu salvar ou false se ocorreu um erro.
function salvarDados(chave, lista, mensagem) {
    try {
        localStorage.setItem(chave, JSON.stringify(lista));
        return true;
    } catch (erro) {
        exibirMensagem(mensagem, "Não foi possível salvar os dados. Tente novamente.", true);
        return false;
    }
}

// Função simples para mostrar sucesso ou erro com as classes do Bootstrap.
function exibirMensagem(elemento, texto, erro) {
    elemento.textContent = texto;
    elemento.classList.remove("text-danger", "text-success");
    if (erro) {
        elemento.classList.add("text-danger");
    } else {
        elemento.classList.add("text-success");
    }
}

// Gera um ID interno a partir do horário atual.
// Se o ID já existir na lista, incrementa até achar um livre.
function gerarId(lista) {
    let id = Date.now();
    for (let registro of lista) {
        if (registro.id >= id) {
            id = registro.id + 1;
        }
    }
    return id;
}

// CRUD DE CATEGORIAS
// Limites escolhidos para o projeto: código 30, nome 100, descrição 500 caracteres.
formCategoria.addEventListener("submit", function (event) {
    event.preventDefault();
    if (!estaLogado()) {
        return;
    }

    // Não sobrescreve os dados se houve erro de leitura.
    if (erroStorageCategorias) {
        exibirMensagem(msgCategoria, "Não foi possível acessar os dados.", true);
        return;
    }

    const codigo = catCodigo.value.trim();
    const nome = catNome.value.trim();
    const descricao = catDescricao.value.trim();

    if (codigo === "" || nome === "" || descricao === "") {
        exibirMensagem(msgCategoria, "Preencha todos os campos.", true);
        return;
    }
    if (codigo.length > 30 || nome.length > 100 || descricao.length > 500) {
        exibirMensagem(msgCategoria, "Limites: código 30, nome 100 e descrição 500 caracteres.", true);
        return;
    }

    // Verifica duplicidade, ignorando a própria categoria em edição.
    // toLowerCase evita que CAT-01 e cat-01 sejam códigos diferentes.
    for (let categoria of categorias) {
        if (categoria.codigo.toLowerCase() === codigo.toLowerCase() && categoria !== categoriaEmEdicao) {
            exibirMensagem(msgCategoria, "Código já cadastrado.", true);
            return;
        }
    }

    // slice() cria uma cópia do array. Só atualizamos o array original
    // depois que a gravação funcionar, para evitar alterações não salvas.
    const listaAtualizada = categorias.slice();
    let mensagem;

    if (categoriaEmEdicao === null) {
        const novaCategoria = {
            id: gerarId(categorias),
            codigo: codigo,
            nome: nome,
            descricao: descricao
        };
        listaAtualizada.push(novaCategoria);
        mensagem = "Categoria cadastrada com sucesso!";
    } else {
        // indexOf encontra a posição do objeto selecionado.
        const index = categorias.indexOf(categoriaEmEdicao);
        if (index === -1) {
            return;
        }

        // Preserva o ID antigo: os produtos continuam vinculados à categoria.
        listaAtualizada[index] = {
            id: categoriaEmEdicao.id,
            codigo: codigo,
            nome: nome,
            descricao: descricao
        };
        mensagem = "Categoria atualizada com sucesso!";
    }

    // Cadastro e edição têm a mesma etapa de persistência.
    if (!salvarDados(chaveCategorias, listaAtualizada, msgCategoria)) {
        return;
    }
    categorias = listaAtualizada;
    limparFormCategoria();
    exibirMensagem(msgCategoria, mensagem, false);
    carregarTabelas();
});

// Preenche os campos sem modificar o registro original.
function editarCategoria(categoria) {
    if (!estaLogado() || erroStorageCategorias) {
        return;
    }
    categoriaEmEdicao = categoria;
    catId.value = categoria.id;
    catCodigo.value = categoria.codigo;
    catNome.value = categoria.nome;
    catDescricao.value = categoria.descricao;
    btnCancelarCat.hidden = false;
    exibirMensagem(msgCategoria, "Editando categoria: " + categoria.nome, false);
    catCodigo.focus();
}

// Limpa o formulário e volta ao modo de cadastro.
function limparFormCategoria() {
    formCategoria.reset();
    catId.value = "";
    categoriaEmEdicao = null;
    btnCancelarCat.hidden = true;
}

// Cancelar não modifica o array e não grava no localStorage.
btnCancelarCat.addEventListener("click", function () {
    limparFormCategoria();
    msgCategoria.textContent = "";
});

function excluirCategoria(categoria) {
    if (!estaLogado()) {
        return;
    }
    if (erroStorageCategorias || erroStorageProdutos) {
        exibirMensagem(msgCategoria, "Não é possível verificar os dados e vínculos.", true);
        return;
    }

    // Regra de negócio: não permite excluir categorias com produtos vinculados.
    // Comparamos o ID da categoria e não o nome ou a posição no array.
    for (let produto of produtos) {
        if (produto.categoriaId === categoria.id) {
            exibirMensagem(msgCategoria, "Categoria possui produtos vinculados. Transfira ou exclua os produtos antes.", true);
            return;
        }
    }

    const index = categorias.indexOf(categoria);
    if (index === -1) {
        return;
    }
    if (!confirm("Deseja realmente excluir esta categoria?")) {
        return;
    }

    // Cria uma cópia antes de remover; a lista original só muda se salvar funcionar.
    const listaAtualizada = categorias.slice();
    listaAtualizada.splice(index, 1); // Remove um elemento na posição encontrada
    if (!salvarDados(chaveCategorias, listaAtualizada, msgCategoria)) {
        return;
    }
    categorias = listaAtualizada;

    if (categoriaEmEdicao === categoria) {
        limparFormCategoria();
    }
    exibirMensagem(msgCategoria, "Categoria excluída com sucesso!", false);
    carregarTabelas();
}

//LISTAGEM DAS CATEGORIAS
// createElement cria elementos HTML; textContent insere texto, não código HTML.
function renderizarTabelaCategorias() {
    tabelaCategorias.innerHTML = ""; // Apenas limpa a tabela anterior
    vazioCategorias.hidden = erroStorageCategorias || categorias.length > 0;

    categorias.forEach(function (categoria) {
        const linha = document.createElement("tr");
        const tdCodigo = document.createElement("td");
        const tdNome = document.createElement("td");
        const tdDescricao = document.createElement("td");
        const tdAcoes = document.createElement("td");
        const btnEditar = document.createElement("button");
        const btnExcluir = document.createElement("button");

        tdCodigo.textContent = categoria.codigo;
        tdNome.textContent = categoria.nome;
        tdDescricao.textContent = categoria.descricao;

        btnEditar.type = "button";
        btnEditar.textContent = "Editar";
        btnEditar.className = "btn btn-warning btn-sm me-2";
        btnEditar.addEventListener("click", function () {
            editarCategoria(categoria);
        });

        btnExcluir.type = "button";
        btnExcluir.textContent = "Excluir";
        btnExcluir.className = "btn btn-danger btn-sm";
        btnExcluir.addEventListener("click", function () {
            excluirCategoria(categoria);
        });

        tdAcoes.appendChild(btnEditar);
        tdAcoes.appendChild(btnExcluir);
        linha.appendChild(tdCodigo);
        linha.appendChild(tdNome);
        linha.appendChild(tdDescricao);
        linha.appendChild(tdAcoes);
        tabelaCategorias.appendChild(linha);
    });
}

// RELACIONAMENTO ENTRE CATEGORIAS E PRODUTOS
// Busca uma categoria pelo ID (como uma chave estrangeira lógica).
function buscarCategoria(id) {
    for (let categoria of categorias) {
        if (categoria.id === id) {
            return categoria;
        }
    }
    return null;
}

// Preenche o select de produtos com as categorias cadastradas.
function carregarSelectCategorias() {
    const valorAnterior = prodCategoria.value;
    prodCategoria.innerHTML = "";

    const opcaoInicial = document.createElement("option");
    opcaoInicial.value = "";
    opcaoInicial.textContent = "Selecione...";
    prodCategoria.appendChild(opcaoInicial);

    categorias.forEach(function (categoria) {
        const opcao = document.createElement("option");
        opcao.value = categoria.id; // O select converte esse valor para texto
        opcao.textContent = categoria.nome;
        prodCategoria.appendChild(opcao);
    });

    // Mantém a seleção anterior quando ela ainda existe.
    if (valorAnterior !== "" && buscarCategoria(Number(valorAnterior)) !== null) {
        prodCategoria.value = valorAnterior;
    }
}

// CRUD DE PRODUTOS
// Limites: código 30, nome 100, descrição 500, plataforma 50 caracteres;
// preço de R$ 0 a R$ 1.000.000 com até 2 casas; estoque inteiro de 0 a 100.000.
formProduto.addEventListener("submit", function (event) {
    event.preventDefault();
    if (!estaLogado()) {
        return;
    }
    if (erroStorageProdutos || erroStorageCategorias) {
        exibirMensagem(msgProduto, "Não foi possível acessar os dados dos cadastros.", true);
        return;
    }

    const codigo = prodCodigo.value.trim();
    const nome = prodNome.value.trim();
    const descricao = prodDescricao.value.trim();
    const plataforma = prodPlataforma.value.trim();
    const status = prodStatus.value;
    // Os valores dos inputs são textos. Number converte para número.
    const categoriaId = Number(prodCategoria.value);
    const preco = Number(prodPreco.value);
    const estoque = Number(prodEstoque.value);

    if (codigo === "" || nome === "" || descricao === "" || plataforma === "" ||
        prodCategoria.value === "" || prodPreco.value === "" || prodEstoque.value === "" || status === "") {
        exibirMensagem(msgProduto, "Preencha todos os campos.", true);
        return;
    }
    if (codigo.length > 30 || nome.length > 100 || descricao.length > 500 || plataforma.length > 50) {
        exibirMensagem(msgProduto, "Limites: código 30, nome 100, descrição 500 e plataforma 50 caracteres.", true);
        return;
    }
    if (buscarCategoria(categoriaId) === null) {
        exibirMensagem(msgProduto, "Selecione uma categoria existente.", true);
        return;
    }
    if (!Number.isFinite(preco) || preco < 0 || preco > 1000000 || prodPreco.validity.stepMismatch) {
        exibirMensagem(msgProduto, "Informe um preço entre 0 e 1.000.000, com até duas casas decimais.", true);
        return;
    }
    if (!Number.isInteger(estoque) || estoque < 0 || estoque > 100000) {
        exibirMensagem(msgProduto, "Informe um estoque inteiro entre 0 e 100.000.", true);
        return;
    }
    if (status !== "Disponível" && status !== "Em Breve" && status !== "Esgotado") {
        exibirMensagem(msgProduto, "Selecione um status válido.", true);
        return;
    }

    // Impede códigos duplicados sem bloquear a edição do próprio registro.
    for (let produto of produtos) {
        if (produto.codigo.toLowerCase() === codigo.toLowerCase() && produto !== produtoEmEdicao) {
            exibirMensagem(msgProduto, "Código já cadastrado.", true);
            return;
        }
    }

    // Define o ID antes de construir o objeto: novo no cadastro, antigo na edição.
    let id;
    if (produtoEmEdicao === null) {
        id = gerarId(produtos);
    } else {
        id = produtoEmEdicao.id;
    }
    const novoProduto = {
        id: id,
        codigo: codigo,
        nome: nome,
        descricao: descricao,
        categoriaId: categoriaId,
        preco: preco,
        estoque: estoque,
        plataforma: plataforma,
        status: status
    };

    // Cria uma cópia do array para não perder a versão anterior em caso de erro.
    const listaAtualizada = produtos.slice();
    let mensagem;
    if (produtoEmEdicao === null) {
        listaAtualizada.push(novoProduto);
        mensagem = "Produto cadastrado com sucesso!";
    } else {
        const index = produtos.indexOf(produtoEmEdicao);
        if (index === -1) {
            return;
        }
        listaAtualizada[index] = novoProduto;
        mensagem = "Produto atualizado com sucesso!";
    }

    if (!salvarDados(chaveProdutos, listaAtualizada, msgProduto)) {

        return;

    }
    produtos = listaAtualizada;
    limparFormProduto();
    exibirMensagem(msgProduto, mensagem, false);
    carregarTabelas();
});

function editarProduto(produto) {
    if (!estaLogado() || erroStorageProdutos || erroStorageCategorias) {
        return;
    }
    produtoEmEdicao = produto;
    prodId.value = produto.id;
    prodCodigo.value = produto.codigo;
    prodNome.value = produto.nome;
    prodDescricao.value = produto.descricao;
    prodCategoria.value = produto.categoriaId;
    prodPreco.value = produto.preco;
    prodEstoque.value = produto.estoque;
    prodPlataforma.value = produto.plataforma;
    prodStatus.value = produto.status;
    btnCancelarProd.hidden = false;
    exibirMensagem(msgProduto, "Editando produto: " + produto.nome, false);
    prodCodigo.focus();
}

function limparFormProduto() {
    formProduto.reset();
    prodId.value = "";
    produtoEmEdicao = null;
    btnCancelarProd.hidden = true;
}

btnCancelarProd.addEventListener("click", function () {
    limparFormProduto();
    msgProduto.textContent = "";
});

function excluirProduto(produto) {
    if (!estaLogado() || erroStorageProdutos) {
        return;
    }
    const index = produtos.indexOf(produto);
    if (index === -1) {
        return;
    }
    if (!confirm("Deseja realmente excluir este produto?")) {
        return;
    }

    const listaAtualizada = produtos.slice();
    listaAtualizada.splice(index, 1);
    if (!salvarDados(chaveProdutos, listaAtualizada, msgProduto)) {
        return;
    }
    produtos = listaAtualizada;
    if (produtoEmEdicao === produto) {
        limparFormProduto();
    }
    exibirMensagem(msgProduto, "Produto excluído com sucesso!", false);
    carregarTabelas();
}

// LISTAGEM DOS PRODUTOS
function renderizarTabelaProdutos() {
    tabelaProdutos.innerHTML = "";
    vazioProdutos.hidden = erroStorageProdutos || produtos.length > 0;

    produtos.forEach(function (produto) {
        const linha = document.createElement("tr");
        const tdCodigo = document.createElement("td");
        const tdNome = document.createElement("td");
        const tdCategoria = document.createElement("td");
        const tdPlataforma = document.createElement("td");
        const tdPreco = document.createElement("td");
        const tdEstoque = document.createElement("td");
        const tdStatus = document.createElement("td");
        const tdAcoes = document.createElement("td");
        const btnEditar = document.createElement("button");
        const btnExcluir = document.createElement("button");

        tdCodigo.textContent = produto.codigo;
        tdNome.textContent = produto.nome;
        // O nome vem da categoria relacionada: renomeá-la atualiza a tabela.
        const categoria = buscarCategoria(produto.categoriaId);
        if (categoria !== null) {
            tdCategoria.textContent = categoria.nome;
        } else {
            tdCategoria.textContent = "Categoria não encontrada";
        }
        tdPlataforma.textContent = produto.plataforma;
        // toLocaleString formata o número no padrão de moeda brasileiro.
        tdPreco.textContent = produto.preco.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
        tdEstoque.textContent = produto.estoque;
        tdStatus.textContent = produto.status;

        btnEditar.type = "button";
        btnEditar.textContent = "Editar";
        btnEditar.className = "btn btn-warning btn-sm me-2";
        btnEditar.addEventListener("click", function () {
            editarProduto(produto);
        });
        btnExcluir.type = "button";
        btnExcluir.textContent = "Excluir";
        btnExcluir.className = "btn btn-danger btn-sm";
        btnExcluir.addEventListener("click", function () {
            excluirProduto(produto);
        });

        tdAcoes.appendChild(btnEditar);
        tdAcoes.appendChild(btnExcluir);
        linha.appendChild(tdCodigo);
        linha.appendChild(tdNome);
        linha.appendChild(tdCategoria);
        linha.appendChild(tdPlataforma);
        linha.appendChild(tdPreco);
        linha.appendChild(tdEstoque);
        linha.appendChild(tdStatus);
        linha.appendChild(tdAcoes);
        tabelaProdutos.appendChild(linha);
    });
}

// INDICADORES E ATUALIZAÇÃO DA INTERFACE
function atualizarIndicadores() {
    let disponiveis = 0;
    for (let produto of produtos) {
        // Conta registros marcados com o status Disponível.
        if (produto.status === "Disponível") {
            disponiveis++;
        }
    }
    indTotalCategorias.textContent = categorias.length;
    indTotalProdutos.textContent = produtos.length;
    indDisponiveis.textContent = disponiveis;
    // Não apresenta zero como se os dados tivessem sido lidos corretamente.
    if (erroStorageCategorias) {
        indTotalCategorias.textContent = "—";
    }
    if (erroStorageProdutos) {
        indTotalProdutos.textContent = "—";
        indDisponiveis.textContent = "—";
    }
}

// Centraliza as atualizações da interface, conforme nossa ideia original.
function carregarTabelas() {
    renderizarTabelaCategorias();
    carregarSelectCategorias();
    renderizarTabelaProdutos();
    atualizarIndicadores();
}

// RECUPERAÇÃO DA SESSÃO
// Precisa ficar no final: os arrays e elementos já devem estar inicializados.
const sessao = sessionStorage.getItem(chaveSessao);
if (sessao === usuarioValido) {
    abrirPainel(sessao);
} else {
    painelAdmin.hidden = true;
    telaLogin.hidden = false;
}
