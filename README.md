# Nexgen Tech — Trabalho Final de Programação Web

**Curso:** Análise e Desenvolvimento de Sistemas (ADS)  
**Disciplina:** Programação Web  
**Ano:** 2026

## 1. Objetivo do projeto

A Nexgen Tech é uma loja fictícia de jogos, periféricos gamers e hardware. O objetivo é demonstrar a integração entre um catálogo público e um sistema administrativo que permite cadastrar, consultar, editar e excluir categorias e produtos. O catálogo utiliza os mesmos registros do painel, sem depender de uma lista fixa.

O sistema também oferece pesquisa por nome, filtro por categoria, simulador de compras com desconto, indicadores administrativos e consulta de endereço por CEP. Não existem compras, pagamentos ou envio real de solicitações.

## 2. Integrantes e divisão do trabalho

| Integrante | Responsabilidade principal |
|---|---|
| Ariel Grassi Coleto | JavaScript: login, armazenamento, CRUDs, relacionamento, indicadores, catálogo, filtros, simulador e ViaCEP. |
| Rabuske | CSS, Bootstrap, identidade visual e responsividade. |
| Adriel | HTML, estrutura das páginas, formulários, tabelas e navegação. |

> Antes da entrega: completar os nomes de Rabuske e Adriel e confirmar a autorização do professor para o trio (o enunciado prevê duplas). Todos devem compreender a integração e apresentar sua participação.

## 3. Como executar

1. Extraia o ZIP para uma pasta.
2. Abra a pasta `Trabalho_Final` no Visual Studio Code.
3. Instale a extensão Live Server, caso necessário.
4. Clique com o botão direito em `index.html` e selecione **Open with Live Server**.
5. Acesse a opção **Área Admin** ou abra `admin.html` pelo mesmo servidor.
6. Entre com as credenciais fictícias abaixo. Cadastre primeiro as categorias e depois os produtos.

Exemplo de origem: `http://127.0.0.1:5500`. As duas páginas devem utilizar exatamente o mesmo protocolo, host e porta. Não misture `localhost` com `127.0.0.1` nem abra os HTMLs diretamente pelo protocolo `file://`.

Alternativa, caso Python esteja instalado: execute `python -m http.server 8000` na pasta e abra `http://localhost:8000/index.html`.

A conexão à internet é necessária para carregar o Bootstrap 5.3.3 pelo CDN e consultar o ViaCEP. Não é necessário instalar um banco de dados nem um backend.

### Conta de demonstração

- Usuário: `admin`
- Senha: `1234`

O login é exclusivamente didático. As credenciais são fictícias e estão no código. A sessão utiliza `sessionStorage`, mantendo apenas o nome do usuário ao atualizar a mesma aba. O botão Sair remove a sessão sem apagar categorias e produtos. Não existe cadastro de usuários.

## 4. Estrutura dos arquivos

```text
Trabalho_Final/
├── index.html
├── admin.html
├── css/
│   └── style.css
├── img/
│   └── banner-gamer.jpg
├── js/
│   ├── admin.js
│   └── site.js
└── README.md
```

- `index.html`: página pública, apresentação, catálogo, pesquisa, filtros, simulador e contato demonstrativo.
- `admin.html`: login, painel, indicadores, formulários e tabelas de categorias e produtos. O menu da conta contém o botão Sair.
- `css/style.css`: estilo compartilhado, paleta azul-escuro, roxo e ciano, formulários, cards, tabelas e responsividade.
- `js/admin.js`: autenticação didática, CRUDs, persistência e indicadores.
- `js/site.js`: leitura dos dados, catálogo, filtros, simulador e consulta de CEP.

## 5. Tecnologias e conceitos

| Tecnologia | Papel no trabalho |
|---|---|
| HTML5 | Define a estrutura, semântica, links, imagens, formulários, tabelas e elementos com IDs. |
| CSS3 | Define aparência: cores, fontes, espaçamentos, bordas, sombras e adaptação à tela. |
| Bootstrap 5.3.3 | Facilita layout responsivo, colunas, botões, cards, tabelas e menu da conta. |
| JavaScript | Implementa eventos, condições, repetições, cálculos, manipulação do DOM e armazenamento. |
| Web Storage | `localStorage` guarda os registros e `sessionStorage` mantém a sessão didática. |
| ViaCEP | API pública de consulta de endereço brasileiro a partir do CEP. |
| Git/GitHub | Organização e colaboração no desenvolvimento. |

O **front-end** é a parte executada no navegador, com a qual o usuário interage. O **back-end** é a parte executada em um servidor, responsável por funções como autenticação, regras de negócio e acesso a um banco de dados. O projeto não possui back-end próprio: a lógica é executada no navegador e a consulta de CEP utiliza um serviço externo.

## 6. Modelo de dados e relacionamento

### Categoria (entidade de apoio)

Exemplo de objeto JavaScript:

```javascript
const categoria = {
    id: 1,
    codigo: "CAT-01",
    nome: "Periféricos",
    descricao: "Mouses, teclados e acessórios"
};
```

| Campo | Tipo | Validação |
|---|---|---|
| id | Número inteiro | Gerado pelo sistema; identificador interno estável e único na lista. |
| codigo | Texto | Obrigatório; até 30 caracteres; único entre categorias, sem distinguir maiúsculas de minúsculas. |
| nome | Texto | Obrigatório; até 100 caracteres. |
| descricao | Texto | Obrigatório; até 500 caracteres. |

### Produto (entidade principal)

```javascript
const produto = {
    id: 10,
    codigo: "PROD-01",
    nome: "Mouse Gamer",
    descricao: "Mouse óptico com iluminação",
    categoriaId: 1,
    preco: 129.90,
    estoque: 10,
    plataforma: "PC",
    status: "Disponível"
};
```

| Campo | Tipo | Validação |
|---|---|---|
| id | Número inteiro | Gerado pelo sistema; preservado durante edição. |
| codigo | Texto | Obrigatório; até 30 caracteres; único entre produtos, sem distinguir maiúsculas de minúsculas. |
| nome | Texto | Obrigatório; até 100 caracteres. |
| descricao | Texto | Obrigatório; até 500 caracteres. |
| categoriaId | Número inteiro | Obrigatório; deve referenciar uma categoria existente. |
| preco | Número | Obrigatório; R$ 0 a R$ 1.000.000, inclusive, com até duas casas decimais. |
| estoque | Número inteiro | Obrigatório; de 0 a 100.000, inclusive. |
| plataforma | Texto | Obrigatório; até 50 caracteres. |
| status | Texto | Obrigatório; Disponível, Em Breve ou Esgotado. |

Os IDs dos exemplos são ilustrativos: `gerarId()` utiliza `Date.now()` e ajusta o número para que seja superior aos IDs existentes na lista. O índice do array não é utilizado como identificador.

### Relacionamento 1:N

```text
CATEGORIA (id)  1 ───────── N  PRODUTO (categoriaId)
```

Uma categoria pode ter zero ou vários produtos. Cada produto deve pertencer a uma categoria existente. O relacionamento é feito pelo ID, e não pelo nome. Renomear uma categoria não altera o vínculo. A exclusão é bloqueada enquanto houver produtos vinculados, mesmo que estejam esgotados. Para excluir a categoria, é necessário transferir ou excluir os produtos primeiro.

## 7. Regras de negócio e funcionamento

### CRUDs e validações

CRUD significa Create (criar), Read (consultar/listar), Update (editar) e Delete (excluir). Os dois cadastros possuem as quatro operações. O formulário de edição é preenchido com os dados existentes; ao salvar, o ID permanece o mesmo. O cancelamento não grava alterações. A exclusão exige confirmação. Textos vazios após `trim()` são recusados e dados digitados são inseridos na página com `textContent`, evitando interpretá-los como HTML.

### Catálogo e filtros

O catálogo mostra nome, descrição, categoria, preço, estoque, plataforma e status dos produtos cadastrados, inclusive os que estão esgotados ou em breve. A pesquisa por nome não diferencia maiúsculas de minúsculas; o filtro utiliza `categoriaId`. Quando ambos são preenchidos, o produto precisa atender às duas condições. Há opção de limpar e mensagem de ausência de resultados.

### Simulador

- Preço unitário: de R$ 1 a R$ 1.000.000, inclusive, com até duas casas decimais.
- Quantidade: inteiro de 1 a 100, inclusive.
- Subtotal = preço unitário × quantidade.
- Desconto = 10% do subtotal quando a quantidade for **maior ou igual a 3**; abaixo de 3, o desconto é zero.
- Total = subtotal − desconto. Valores são arredondados para centavos.
- O cálculo é atualizado ao alterar preço ou quantidade e pode ser acionado pelo botão Calcular. Entradas inválidas ocultam o resultado anterior e exibem mensagem.

| Preço | Quantidade | Subtotal | Desconto | Total |
|---:|---:|---:|---:|---:|
| R$ 100,00 | 2 | R$ 200,00 | R$ 0,00 | R$ 200,00 |
| R$ 100,00 | 3 | R$ 300,00 | R$ 30,00 | R$ 270,00 |
| R$ 100,00 | 4 | R$ 400,00 | R$ 40,00 | R$ 360,00 |

### Indicadores administrativos

1. Total de categorias: `categorias.length`.
2. Total de jogos/produtos: `produtos.length`.
3. Itens disponíveis: quantidade de registros cujo status é exatamente `Disponível` (não é a soma das unidades em estoque).

O painel recalcula os indicadores após as alterações nos cadastros. O status é informado manualmente; não há ajuste automático pelo estoque.

## 8. Persistência, sessão e integração

O JavaScript trabalha com arrays de objetos. O `localStorage` armazena strings, por isso usamos `JSON.stringify()` para gravar os arrays e `JSON.parse()` para recuperá-los.

```javascript
// Exemplo didático de persistência
localStorage.setItem("nexgen-categorias", JSON.stringify(categorias));
const dados = JSON.parse(localStorage.getItem("nexgen-categorias"));
```

Chaves reais da aplicação:

| Armazenamento | Chave | Conteúdo |
|---|---|---|
| localStorage | `nexgen-categorias` | Array de categorias convertido em JSON. |
| localStorage | `nexgen-produtos` | Array de produtos convertido em JSON. |
| sessionStorage | `nexgen-usuario` | Nome do usuário autenticado. |

O administrativo grava os dados; o site público lê as mesmas chaves. `carregarTabelas()` centraliza a atualização do painel; `carregarCatalogo()` atualiza o catálogo na inicialização, ao voltar pelo histórico e quando o armazenamento é alterado em outra aba da mesma origem.

Quando não existem dados, o sistema começa com arrays vazios. Caso o JSON seja inválido ou a estrutura não seja compatível, o programa informa o erro e não apaga automaticamente os dados. O painel também usa `try/catch` ao salvar. Uma cópia do array é alterada antes da gravação; a lista principal é substituída apenas depois do sucesso da operação.

### Objeto, array e JSON

- **Objeto:** representa um registro com propriedades, como `{ id: 1, nome: "Periféricos" }`.
- **Array:** lista de elementos, como `[{ id: 1, nome: "Periféricos" }]`.
- **JSON:** formato textual de intercâmbio e armazenamento, como `[{"id":1,"nome":"Periféricos"}]`. Não é o próprio objeto JavaScript.

## 9. Consulta ViaCEP, DNS e HTTP/HTTPS

O endereço é consultado no formulário de contato/orçamento. O CEP é texto para preservar zeros iniciais; `limparCep()` remove espaços, hífens e pontos, enquanto `cepValido()` verifica oito algarismos.

Ao clicar em Buscar CEP, `site.js` desabilita o botão, mostra que está consultando e realiza uma requisição GET ao endereço `https://viacep.com.br/ws/01001000/json/` (CEP público de teste, não endereço pessoal).

O **DNS** resolve o domínio `viacep.com.br` para um endereço IP. O **HTTP** define a comunicação de requisição e resposta entre cliente e servidor. O **HTTPS** utiliza TLS para proteger essa comunicação em trânsito. A requisição é iniciada com `fetch()`; `async/await` permite aguardar a resposta sem bloquear a interação da página.

Exemplo reduzido da consulta (o código real possui validações e tratamento adicional):

```javascript
const resposta = await fetch("https://viacep.com.br/ws/" + cep + "/json/");
const dados = await resposta.json();
```

A API retorna JSON com campos como `logradouro`, `bairro`, `localidade` e `uf`. O JavaScript utiliza esses dados para preencher rua, bairro, cidade e UF. Número e complemento permanecem manuais. CEP inválido, inexistente e falha de rede recebem mensagens distintas; o botão é reativado pelo `finally`, e os campos continuam editáveis. O formulário não envia nem armazena contatos: apenas informa que a simulação foi concluída.

## 10. Conteúdos da disciplina aplicados

| Conceito | Onde aparece no código |
|---|---|
| Variáveis e constantes | `let categorias`, `const chaveCategorias`, credenciais fictícias e valores dos inputs. |
| Funções | `abrirPainel()`, `salvarDados()`, `carregarTabelas()`, `buscarCategoria()`, `calcularSimulador()`. |
| Eventos | `submit` para formulários, `click` para botões, `input` e `change` para filtros e cálculo. |
| DOM | `getElementById`, `createElement`, `appendChild`, `textContent` e `hidden`. |
| Arrays de objetos | Listas `categorias` e `produtos`; `push`, `splice`, `slice` e `indexOf`. |
| Condições e operadores lógicos | Login com `&&`, validações com `||`, negação com `!` e desconto com `if`. |
| Laços | `for...of` para validar e buscar; `forEach` para renderizar tabelas e opções. |
| Conversão e matemática | `Number`, `Number.isInteger`, `Number.isFinite`, `Math.round` e cálculo de desconto. |
| JSON e armazenamento | `lerDados()`, `salvarDados()` e `lerLista()`. |
| Requisições e tratamento de erros | `fetch`, `async/await`, `try/catch/finally` na consulta ViaCEP. |

### Exemplos complementares de estruturas de controle

Os exemplos abaixo são didáticos e independentes. Não foi necessário forçar todas essas estruturas dentro da aplicação.

**while:** quando é preciso repetir enquanto uma condição for verdadeira.

```javascript
let i = 0;
while (i < produtos.length) {
    console.log(produtos[i].nome);
    i++; // Avança para o próximo registro.
}
```

**do...while:** executa pelo menos uma vez antes de testar a condição.

```javascript
let tentativa = 1;
do {
    console.log("Tentativa " + tentativa);
    tentativa++;
} while (tentativa <= 3);
```

**for:** quando é necessário controlar um índice.

```javascript
for (let i = 0; i < categorias.length; i++) {
    console.log(categorias[i].nome);
}
```

**break e continue:** `continue` pula a iteração atual; `break` encerra o laço.

```javascript
for (let produto of produtos) {
    if (produto.status !== "Disponível") {
        continue; // Ignora produtos indisponíveis.
    }
    if (produto.codigo === "PROD-01") {
        console.log(produto.nome);
        break; // Encerra a busca após encontrar o código.
    }
}
```

**switch:** facilita a escolha entre diferentes valores de uma variável.

```javascript
switch (produto.status) {
    case "Disponível":
        console.log("Disponível para compra");
        break;
    case "Em Breve":
        console.log("Aguardando lançamento");
        break;
    case "Esgotado":
        console.log("Sem disponibilidade");
        break;
    default:
        console.log("Status inválido");
}
```

## 11. Dados fictícios para a demonstração

O ZIP não contém os registros do navegador. Cadastre estes exemplos antes da apresentação (ou durante a demonstração). São sugestões fictícias, não registros já inseridos.

| Código | Categoria | Descrição |
|---|---|---|
| CAT-01 | Periféricos | Acessórios para computador e consoles. |
| CAT-02 | Hardware | Componentes internos para computadores. |
| CAT-03 | Jogos | Jogos e licenças digitais. |

| Código | Produto | Categoria | Descrição | Plataforma | Preço (R$) | Estoque | Status |
|---|---|---|---|---|---:|---:|---|
| PROD-01 | Mouse Gamer | Periféricos | Mouse óptico com iluminação. | PC | 129,90 | 10 | Disponível |
| PROD-02 | Teclado Mecânico | Periféricos | Teclado com teclas mecânicas. | PC | 249,90 | 0 | Esgotado |
| PROD-03 | SSD 1 TB | Hardware | Unidade de armazenamento. | PC | 399,90 | 8 | Disponível |
| PROD-04 | Memória RAM 16 GB | Hardware | Módulo de memória. | PC | 259,90 | 5 | Disponível |
| PROD-05 | Neon Racing | Jogos | Jogo fictício de corrida. | PC | 89,90 | 0 | Em Breve |
| PROD-06 | Galaxy Quest | Jogos | Jogo fictício de aventura. | PS5 | 159,90 | 12 | Disponível |

Com esses registros, os indicadores esperados são: 3 categorias, 6 produtos e 4 itens disponíveis.

## 12. Testes e resultados

**Método:** os scripts do ZIP final foram verificados com `node --check` e testes automatizados em Node.js com DOM, armazenamento e ViaCEP simulados. Os resultados identificados como simulados foram efetivamente observados nesse ambiente. Eles não substituem a conferência visual e os testes no navegador real. Os demais testes estão marcados como pendentes; o grupo deve registrar o resultado obtido antes de entregar. Não foram realizados testes reais de rede com o ViaCEP.

| ID | Entrada / ação | Resultado esperado | Resultado obtido na revisão |
|---|---|---|---|
| T01 | Abrir `index.html` sem sessão | Catálogo acessível sem login. | Catálogo renderizado no DOM simulado; acesso real a conferir. |
| T02 | Login vazio | Não liberar painel; mostrar validação. | Pendente no navegador. |
| T03 | Login admin / senha errada | Recusar credenciais. | Pendente no navegador. |
| T04 | Login admin / 1234 | Abrir painel, registrar sessão. | Simulado: painel aberto. |
| T05 | Abrir `admin.html` sem sessão | Mostrar login, painel oculto. | Pendente no navegador. |
| T06 | Atualizar página logada | Manter sessão e exibir painel. | Pendente no navegador. |
| T07 | Clicar Sair e atualizar | Remover sessão, preservar cadastros. | Simulado: sessão removida; persistência da lista confirmada. Recarga real pendente. |
| T08 | Criar duas categorias válidas | Duas categorias gravadas e listadas. | Simulado: 2 categorias no array. Conferir tabela real. |
| T09 | Editar nome de uma categoria vinculada | Atualizar o nome sem perder o vínculo ou duplicar. | Simulado: nome atualizado, vínculo mantido e total preservado. |
| T10 | Excluir categoria sem produtos | Remover categoria após confirmação. | Simulado: total reduzido de 2 para 1. |
| T11 | Criar produto válido ligado à categoria | Produto gravado e listado. | Simulado: 1 produto no array e 1 disponível. Conferir tabela real. |
| T12 | Editar produto e trocar categoria/status | Preservar registro e atualizar vínculo e indicador. | Simulado: 1 produto permaneceu; disponíveis passou a 0. |
| T13 | Excluir produto confirmado | Produto removido do array e armazenamento. | Simulado: lista persistida com 0 produtos. |
| T14 | Editar categoria/produto, mudar nome e Cancelar | Não salvar alteração. | Pendente no navegador (testar ambos). |
| T15 | Repetir código de categoria e produto, inclusive com letras minúsculas | Recusar duplicidade. | Pendente no navegador (testar ambos). |
| T16 | Preço negativo; estoque negativo/fracionado | Recusar os valores. | Pendente no navegador. |
| T17 | Excluir categoria com produto vinculado | Bloquear exclusão e preservar registros. | Simulado: as 2 categorias permaneceram. |
| T18 | Pesquisar Mouse e filtrar a categoria correspondente | Exibir somente o produto correspondente. | Simulado: 1 card. |
| T19 | Combinar pesquisa Mouse e categoria incompatível; limpar filtros | Mostrar nenhum resultado; depois recuperar a lista. | Simulado: 0 cards, depois 2 cards. |
| T20 | Atualizar a página após cadastro | Manter registros sem duplicação. | Gravação/leitura simuladas; recarga real pendente. |
| T21 | Criar, editar e excluir produto; voltar ao catálogo | Catálogo refletir cada operação. | Simulado: leitura de 2 produtos e redução a 1 após evento storage; demonstrar as três operações no navegador. |
| T22 | Simulador: R$ 100 × 2 e × 3 | Totais de R$ 200 e R$ 270, respectivamente. | Simulado: ambos os valores corretos. |
| T23 | Quantidade 101; depois Limpar | Ocultar resultado inválido e limpar mensagem. | Simulado: resultado oculto e mensagem limpa. |
| T24 | CEP 01001-000 | Preencher endereço, manter número manual. | API simulada: cidade São Paulo preenchida e número vazio. |
| T25 | CEP 123 | Informar CEP inválido sem consultar. | Simulado: mensagem de CEP inválido; sem nova requisição. |
| T26 | CEP de teste inexistente (99999999) | Informar inexistência, permitir edição manual. | API simulada com `erro: true`: mensagem de inexistência. |
| T27 | Simular falha de rede | Mensagem de erro e botão reativado. | API simulada rejeitada: mensagem de falha e botão habilitado. |
| T28 | Armazenamento com JSON inválido (em perfil de teste) | Informar erro sem apagar o dado. | Site simulado: erro exibido e valor original preservado. Conferir painel real. |
| T29 | Tela pequena, ex. 390 px | Layout legível e tabelas com rolagem. | Pendente de teste visual no navegador. |
| T30 | Informar texto `<b>Teste</b>` em nome/descrição | Exibir texto literal, sem interpretar HTML. | Pendente de conferência visual no navegador. |
| T31 | Cancelar confirmação de exclusão | Registro permanece. | Pendente no navegador (testar ambos). |
| T32 | Simulador: preço mínimo/máximo, quantidade 1/100, valores fora dos limites | Calcular dentro dos limites; recusar fora. | Pendente de teste dos demais limites. |
| T33 | Submeter formulário de contato com dados fictícios válidos | Informar simulação sem envio real. | Pendente no navegador. |

**Atenção:** para testar JSON inválido, use um perfil/ambiente de teste separado, evitando danificar os cadastros utilizados na apresentação. Não execute `localStorage.clear()` no navegador pessoal.

## 13. Limitações conhecidas

- Login simulado no navegador: o código, o armazenamento e a sessão podem ser alterados pelo usuário. Não é segurança para produção. Um sistema real precisa de autenticação/autorização verificadas no servidor, armazenamento seguro de senhas e HTTPS.
- `localStorage` não sincroniza computadores, perfis ou origens diferentes; os registros não acompanham o ZIP. A aplicação não publica um banco de dados na internet e não possui controle robusto de gravações simultâneas em várias abas administrativas.
- A API ViaCEP e o Bootstrap CDN dependem de conexão e disponibilidade externas. Em falha na consulta, o endereço pode ser preenchido manualmente.
- Não há checkout, pagamento, transmissão real de contato ou cadastro de usuários. Status e estoque são campos administrados manualmente.
- A revisão automatizada utilizou simulações; os testes reais de interface, rede e responsividade precisam ser concluídos pelo grupo.

## 14. Fontes e ferramentas

- Enunciado do professor: *Trabalho final: site público e sistema de gestão integrado*.
- Bootstrap 5.3: https://getbootstrap.com/docs/5.3/ (documentação da biblioteca utilizada).
- ViaCEP: https://viacep.com.br/ (serviço de consulta de CEP).
- MDN Web Docs: https://developer.mozilla.org/pt-BR/ (referência complementar para HTML, CSS, JavaScript e APIs do navegador).
- Visual Studio Code e Live Server: ambiente sugerido para execução e testes.
- Git/GitHub: organização do projeto e versionamento.
- ChatGPT (OpenAI): apoio na organização do projeto, orientação de programação, revisão e geração de partes do CSS/JavaScript, documentação e roteiro de apresentação.
- Gamma: ferramenta prevista para elaboração dos slides, a partir de roteiro revisado pelo grupo.
- Imagem `img/banner-gamer.jpg`: fornecida pela equipe. **Completar a fonte/autoria da imagem antes da entrega**, pois o ZIP não informa sua origem.

## 15. Roteiro de demonstração

1. Abrir a página pública e mostrar a navegação e o catálogo.
2. Demonstrar login incorreto e login correto; mostrar o painel.
3. Criar uma categoria e um produto; mostrar o relacionamento e os indicadores.
4. Voltar ao catálogo, pesquisar e filtrar; retornar ao painel, editar e comprovar a alteração.
5. Tentar excluir uma categoria vinculada; transferir ou remover o produto e demonstrar a exclusão permitida.
6. Demonstrar a persistência após atualizar e a manutenção dos registros após logout.
7. Simular R$ 100 × 2 e R$ 100 × 3; demonstrar ViaCEP e explicar a opção de preencher manualmente.
8. Mostrar o código das funções principais e explicar as limitações do armazenamento e da segurança.

**Importante:** todos os integrantes devem conseguir localizar, explicar e modificar o código durante a apresentação. A demonstração do funcionamento é mais importante do que apenas ler os slides.
