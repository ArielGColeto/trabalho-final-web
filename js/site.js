// NEXGEN TECH - SITE PÚBLICO
// Catálogo, filtros, simulador de compras e consulta de CEP.
// Os dados são lidos das mesmas chaves usadas no admin.js.

// 1. CAPTURA DOS ELEMENTOS DO CATÁLOGO
const buscaNome = document.getElementById("busca-nome");
const filtroCategoria = document.getElementById("filtro-categoria");
const btnLimparFiltros = document.getElementById("btn-limpar-filtros");
const msgCatalogo = document.getElementById("msg-catalogo");
const listaCatalogo = document.getElementById("lista-catalogo");

const chaveCategorias = "nexgen-categorias"; // Mesma chave do painel
const chaveProdutos = "nexgen-produtos";
let categorias = []; // Array de objetos de categoria
let produtos = []; // Array de objetos de produto
let erroStorage = false;

//LEITURA DOS DADOS E RELACIONAMENTO
// Retorna uma lista vazia quando ainda não existe cadastro.
function lerLista(chave) {
    const dados = localStorage.getItem(chave);
    if (dados === null) {
        return [];
    }
    // Converte o texto JSON em um array JavaScript.
    const lista = JSON.parse(dados);
    if (!Array.isArray(lista)) {
        throw new Error("Os dados não são um array.");
    }
    return lista;
}

// Recebe o ID e devolve a categoria correspondente, se existir.
function buscarCategoria(id) {
    for (let categoria of categorias) {
        if (categoria.id === id) {
            return categoria;
        }
    }
    return null; // Nenhuma categoria encontrada
}

// Preenche as opções do filtro com os nomes das categorias.
function carregarFiltroCategorias() {
    const valorAnterior = filtroCategoria.value;
    filtroCategoria.innerHTML = ""; // Limpa as opções antigas

    const opcaoTodas = document.createElement("option");
    opcaoTodas.value = "";
    opcaoTodas.textContent = "Todas as categorias";
    filtroCategoria.appendChild(opcaoTodas);

    categorias.forEach(function (categoria) {
        const opcao = document.createElement("option");
        opcao.value = categoria.id; // O valor é o ID, não o nome
        opcao.textContent = categoria.nome;
        filtroCategoria.appendChild(opcao);
    });

    // Mantém o filtro se a categoria ainda existir.
    if (valorAnterior !== "" && buscarCategoria(Number(valorAnterior)) !== null) {
        filtroCategoria.value = valorAnterior;
    }
}

// 3. RENDERIZAÇÃO DO CATÁLOGO
// Formata um valor numérico para reais, por exemplo: R$ 150,00.
function formatarMoeda(valor) {
    return valor.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
}

// Cria um parágrafo de texto e o coloca dentro de um elemento.
// textContent garante que o texto digitado não seja executado como HTML.
function adicionarTexto(elemento, texto, classe) {
    const paragrafo = document.createElement("p");
    paragrafo.textContent = texto;
    paragrafo.className = classe;
    elemento.appendChild(paragrafo);
}

// Monta um card Bootstrap para cada produto aprovado pelos filtros.
function criarCardProduto(produto, nomeCategoria) {
    const coluna = document.createElement("div");
    coluna.className = "col-sm-6 col-lg-4"; // 1, 2 ou 3 colunas conforme a tela

    const card = document.createElement("div");
    card.className = "card h-100 shadow-sm";

    const corpo = document.createElement("div");
    corpo.className = "card-body";

    const titulo = document.createElement("h3");
    titulo.className = "h5 card-title";
    titulo.textContent = produto.nome;
    corpo.appendChild(titulo);

    adicionarTexto(corpo, "Categoria: " + nomeCategoria, "small text-muted mb-2");
    adicionarTexto(corpo, produto.descricao, "card-text");
    adicionarTexto(corpo, "Plataforma: " + produto.plataforma, "small mb-1");
    adicionarTexto(corpo, "Estoque: " + produto.estoque, "small mb-2");
    adicionarTexto(corpo, formatarMoeda(produto.preco), "fs-5 fw-bold mb-2");
    adicionarTexto(corpo, "Status: " + produto.status, "mb-0");

    // Monta a hierarquia: coluna > card > corpo > textos.
    card.appendChild(corpo);
    coluna.appendChild(card);
    listaCatalogo.appendChild(coluna);
}

function renderizarCatalogo() {
    listaCatalogo.innerHTML = ""; // Limpa a listagem, evitando duplicação

    if (erroStorage) {
        msgCatalogo.textContent = "Erro ao ler o catálogo. Os dados armazenados foram preservados.";
        return;
    }

    const nomeBuscado = buscaNome.value.trim().toLowerCase();
    const categoriaSelecionada = filtroCategoria.value;
    let quantidade = 0; // Contador de produtos exibidos

    for (let produto of produtos) {
        // includes verifica se o nome contém o texto da pesquisa.
        const nomeCorresponde = produto.nome.toLowerCase().includes(nomeBuscado);
        // O value do select é texto; convertemos para comparar IDs numéricos.
        const categoriaCorresponde = categoriaSelecionada === "" ||
            produto.categoriaId === Number(categoriaSelecionada);

        // Os dois filtros precisam ser atendidos ao mesmo tempo (E).
        if (nomeCorresponde && categoriaCorresponde) {
            const categoria = buscarCategoria(produto.categoriaId);
            let nomeCategoria = "Categoria não encontrada";
            if (categoria !== null) {
                nomeCategoria = categoria.nome;
            }
            criarCardProduto(produto, nomeCategoria);
            quantidade++;
        }
    }

    if (quantidade === 0) {
        msgCatalogo.textContent = "Nenhum produto encontrado.";
    } else {
        msgCatalogo.textContent = quantidade + " produto(s) encontrado(s).";
    }
}

// Lê novamente os cadastros, sem escrever ou apagar dados no localStorage.
function carregarCatalogo() {
    erroStorage = false;
    try {
        categorias = lerLista(chaveCategorias);
        produtos = lerLista(chaveProdutos);
        // Evita tentar renderizar registros com estrutura incompatível.
        for (let categoria of categorias) {
            if (categoria === null || typeof categoria.nome !== "string" ||
                !Number.isSafeInteger(categoria.id)) {
                throw new Error("Categoria inválida.");
            }
        }
        for (let produto of produtos) {
            if (produto === null || typeof produto.nome !== "string" ||
                typeof produto.descricao !== "string" || typeof produto.plataforma !== "string" ||
                typeof produto.status !== "string" || !Number.isSafeInteger(produto.categoriaId) ||
                !Number.isFinite(produto.preco) || !Number.isInteger(produto.estoque)) {
                throw new Error("Produto inválido.");
            }
        }
    } catch (erro) {
        // Limpa apenas os arrays em memória, não os dados persistidos.
        categorias = [];
        produtos = [];
        erroStorage = true;
    }
    carregarFiltroCategorias();
    renderizarCatalogo();
}

// input dispara a cada alteração no texto; change, ao trocar a opção.
buscaNome.addEventListener("input", renderizarCatalogo);
filtroCategoria.addEventListener("change", renderizarCatalogo);

btnLimparFiltros.addEventListener("click", function () {
    buscaNome.value = "";
    filtroCategoria.value = "";
    renderizarCatalogo();
});

// Ao voltar pelo histórico ou mudar dados em outra aba, atualiza a listagem.
window.addEventListener("pageshow", carregarCatalogo);
window.addEventListener("storage", function (event) {
    if (event.key === chaveCategorias || event.key === chaveProdutos || event.key === null) {
        carregarCatalogo();
    }
});

// 4. SIMULADOR DE COMPRA
const formSimulador = document.getElementById("form-simulador");
const simPreco = document.getElementById("sim-preco");
const simQtd = document.getElementById("sim-qtd");
const msgSimuladorErro = document.getElementById("msg-simulador-erro");
const resultadoSimulador = document.getElementById("resultado-simulador");
const resSubtotal = document.getElementById("res-subtotal");
const resDesconto = document.getElementById("res-desconto");
const resTotal = document.getElementById("res-total");

// Regra do HTML: 10% de desconto a partir de 3 unidades, inclusive.
function calcularSimulador() {
    resultadoSimulador.hidden = true; // Não mostra um cálculo antigo inválido
    msgSimuladorErro.textContent = "";

    // Number converte o valor textual do input para número.
    const preco = Number(simPreco.value);
    const quantidade = Number(simQtd.value);

    // O preço mínimo do HTML é R$ 1 e o máximo escolhido é R$ 1 milhão.
    if (simPreco.value === "" || !Number.isFinite(preco) || preco < 1 ||
        preco > 1000000 || simPreco.validity.stepMismatch) {
        msgSimuladorErro.textContent = "Informe um preço entre R$ 1 e R$ 1.000.000, com até duas casas decimais.";
        return;
    }
    if (simQtd.value === "" || !Number.isInteger(quantidade) || quantidade < 1 || quantidade > 100) {
        msgSimuladorErro.textContent = "Informe uma quantidade inteira de 1 a 100.";
        return;
    }

    const subtotal = Math.round(preco * quantidade * 100) / 100;
    let desconto = 0;
    if (quantidade >= 3) {
        // Math.round arredonda o desconto para centavos.
        desconto = Math.round(subtotal * 10) / 100;
    }
    const total = Math.round((subtotal - desconto) * 100) / 100;

    resSubtotal.textContent = formatarMoeda(subtotal);
    resDesconto.textContent = formatarMoeda(desconto);
    resTotal.textContent = formatarMoeda(total);
    resultadoSimulador.hidden = false;
}

formSimulador.addEventListener("submit", function (event) {
    event.preventDefault();
    calcularSimulador();
});

// Recalcula assim que o preço ou a quantidade mudar.
simPreco.addEventListener("input", calcularSimulador);
simQtd.addEventListener("input", calcularSimulador);

// O botão Limpar já é do tipo reset no HTML.
formSimulador.addEventListener("reset", function () {
    resultadoSimulador.hidden = true;
    msgSimuladorErro.textContent = "";
    resSubtotal.textContent = formatarMoeda(0);
    resDesconto.textContent = formatarMoeda(0);
    resTotal.textContent = formatarMoeda(0);
});

// 5. CONTATO E VIACEP
const formContato = document.getElementById("form-contato");
const contatoNome = document.getElementById("contato-nome");
const contatoEmail = document.getElementById("contato-email");
const contatoCep = document.getElementById("contato-cep");
const contatoRua = document.getElementById("contato-rua");
const contatoNumero = document.getElementById("contato-numero");
const contatoComplemento = document.getElementById("contato-complemento");
const contatoBairro = document.getElementById("contato-bairro");
const contatoCidade = document.getElementById("contato-cidade");
const contatoUf = document.getElementById("contato-uf");
const contatoMensagem = document.getElementById("contato-mensagem");
const btnBuscarCep = document.getElementById("btn-buscar-cep");
const statusCep = document.getElementById("status-cep");
const msgContato = document.getElementById("msg-contato");

// Retira espaços, pontos e hífens, preservando zeros iniciais do CEP.
function limparCep(valor) {
    return valor.trim().split("-").join("").split(".").join("").split(" ").join("");
}

// O CEP deve ser texto com exatamente oito algarismos.
function cepValido(cep) {
    if (cep.length !== 8) {
        return false;
    }
    for (let caractere of cep) {
        if (caractere < "0" || caractere > "9") {
            return false;
        }
    }
    return true;
}

// async permite usar await para aguardar a resposta da API sem travar a página.
btnBuscarCep.addEventListener("click", async function () {
    const cep = limparCep(contatoCep.value);
    if (!cepValido(cep)) {
        statusCep.textContent = "CEP inválido. Informe oito dígitos.";
        return;
    }

    btnBuscarCep.disabled = true; // Impede cliques repetidos durante a consulta
    statusCep.textContent = "Consultando CEP...";

    try {
        // fetch realiza uma requisição HTTP à API pública ViaCEP.
        const resposta = await fetch("https://viacep.com.br/ws/" + cep + "/json/");
        if (!resposta.ok) {
            throw new Error("Falha na requisição.");
        }
        const dados = await resposta.json(); // Converte a resposta JSON em objeto

        // Evita preencher um endereço antigo se o usuário alterou o CEP.
        if (limparCep(contatoCep.value) !== cep) {
            statusCep.textContent = "CEP alterado. Faça uma nova consulta.";
        } else if (dados.erro) {
            statusCep.textContent = "CEP inexistente. Preencha o endereço manualmente.";
        } else {
            contatoRua.value = dados.logradouro || "";
            contatoBairro.value = dados.bairro || "";
            contatoCidade.value = dados.localidade || "";
            contatoUf.value = dados.uf || "";
            // Número e complemento continuam manuais.
            statusCep.textContent = "CEP encontrado. Confira e complete o endereço.";
        }
    } catch (erro) {
        // Em caso de falha, os campos continuam editáveis.
        statusCep.textContent = "Falha na consulta. Preencha o endereço manualmente.";
    } finally {
        // Executa tanto no sucesso quanto no erro.
        btnBuscarCep.disabled = false;
    }
});

// O formulário é somente uma demonstração; não transmite nem salva contatos.
formContato.addEventListener("submit", function (event) {
    event.preventDefault();
    if (contatoNome.value.trim() === "" || contatoEmail.value.trim() === "" ||
        !cepValido(limparCep(contatoCep.value)) || contatoRua.value.trim() === "" ||
        contatoNumero.value.trim() === "" || contatoBairro.value.trim() === "" ||
        contatoCidade.value.trim() === "" || contatoUf.value.trim().length !== 2 ||
        contatoMensagem.value.trim() === "") {
        msgContato.textContent = "Confira todos os campos obrigatórios e o CEP.";
        return;
    }
    msgContato.textContent = "Simulação concluída! Nenhuma solicitação real foi enviada.";
    formContato.reset();
    statusCep.textContent = "";
});

// 6. INICIALIZAÇÃO
// Executa quando o script é carregado, após os elementos HTML existirem.
carregarCatalogo();
