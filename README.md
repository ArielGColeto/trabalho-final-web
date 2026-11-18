# TechStore — Trabalho Final de Programação Web

> **Status:** planejamento e estrutura inicial. As páginas e funcionalidades ainda não foram implementadas.

Projeto acadêmico de Programação Web: um **catálogo público de produtos de tecnologia** integrado a um **sistema administrativo didático**. Usaremos HTML, CSS, Bootstrap 5 e JavaScript, sem backend nem banco de dados.

## Equipe

| Integrante | Responsabilidades principais |
|---|---|
| Ariel | JavaScript: CRUDs, validações, login simulado, filtros, localStorage, cálculos, indicadores e ViaCEP |
| Rabuske | CSS e Bootstrap: layout, identidade visual, responsividade e usabilidade |
| Adriel | HTML: páginas, navegação, formulários, tabelas e semântica |

**Importante:** o enunciado fala em **duplas**. Precisamos confirmar com o professor se o trio é permitido. Todos deverão entender e apresentar o projeto: 50% da nota depende da apresentação individual.

## Funcionalidades planejadas

### Site público (sem login)
- Cabeçalho, logotipo/nome, menu com pelo menos três links funcionais, apresentação, catálogo, Sobre/Contato e rodapé.
- Cards de produtos preenchidos com dados do cadastro administrativo, nunca catálogo fixo independente.
- Pesquisa por nome e filtro por categoria funcionando juntos, opção de limpar e mensagem sem resultados.
- Imagens com texto alternativo, HTML semântico, CSS próprio e adaptação para celular.

### Administração (login didático)
- Login com usuário e senha fictícios, validações, mensagens de erro, bloqueio de acesso direto ao painel sem sessão, usuário conectado e logout.
- Dois CRUDs completos e relacionados: **categorias** e **produtos**.
- Relacionar produtos por `categoriaId` (ID estável, não índice de array); impedir excluir categoria com produtos vinculados e impedir referências inexistentes.
- Editar sem duplicar, cancelar edição, confirmar exclusão, validar texto/número, impedir código de produto duplicado; renderizar entradas como texto, sem executar HTML.
- Dashboard com pelo menos três indicadores calculados dos registros.
- Simulador de orçamento: preço × quantidade, desconto condicional, limites e mensagens para entradas inválidas.
- Formulário com CEP e consulta à **ViaCEP** usando `fetch`, `async/await` e `try/catch`, incluindo tratamento de CEP inválido, inexistente e falhas de rede.

### Persistência
- Os dois cadastros usam `localStorage` com `JSON.stringify` e `JSON.parse`, preservando dados após recarga.
- Login em memória ou `sessionStorage` (definição posterior); nunca guardar senha digitada.
- **Atenção:** o `localStorage` funciona apenas no mesmo navegador e origem (protocolo + host + porta); não sincroniza computadores. Login no navegador é **simulação didática, não autenticação segura**.

## Modelo inicial (sujeito à definição da equipe)

**Categoria (entidade de apoio)**

```js
{
  id: "cat-001",
  nome: "Periféricos",
  descricao: "Mouses, teclados e acessórios",
  departamento: "Informática"
}
```

**Produto (entidade principal)**

```js
{
  id: "prod-001",
  categoriaId: "cat-001",
  nome: "Teclado Mecânico",
  descricao: "Teclado para computador",
  codigo: "TEC-001",
  marca: "Marca Exemplo",
  preco: 249.90,
  estoque: 10,
  status: "ativo"
}
```

Os limites de texto, preço e estoque e a estratégia dos IDs serão documentados antes da implementação.

**Regra de cálculo proposta:** subtotal = preço × quantidade; desconto de 10% quando subtotal for maior ou igual a R$ 500, senão sem desconto. Ainda precisa de validação da equipe.

**Indicadores propostos:** número de produtos, número de categorias, total de unidades em estoque e (opcional) produtos ativos/inativos.

**Dados para demonstração:** pelo menos 3 categorias e 6 produtos com vínculos/status variados.

## Estrutura do repositório

```text
trabalho-final-web/
├── README.md
├── guide.md
├── .gitignore
├── index.html              # futuro: site público
├── login.html              # futuro: acesso administrativo
├── admin.html              # futuro: painel administrativo
├── css/
│   └── style.css           # futuro
├── js/
│   ├── storage.js          # futuro
│   ├── auth.js             # futuro
│   ├── categorias.js       # futuro
│   ├── produtos.js         # futuro
│   ├── catalogo.js         # futuro
│   ├── dashboard.js        # futuro
│   └── viacep.js           # futuro
├── assets/
│   └── images/
└── docs/
```

**Este commit inicial contém apenas documentação, configuração e arquivos `.gitkeep` para manter as pastas vazias.** Não estamos entregando a aplicação pronta.

## Como executar (quando desenvolvido)

1. Clonar: `git clone https://github.com/ArielGColeto/trabalho-final-web.git`.
2. Abrir a pasta no VS Code.
3. Usar um servidor HTTP local, como a extensão Live Server.
4. Abrir o catálogo e as páginas administrativas na **mesma origem**, por exemplo `http://127.0.0.1:5500/`, para compartilhar o `localStorage`.

**Credenciais de demonstração:** a definir quando o login for implementado; usar somente dados fictícios.

## Plano de três aulas

1. **Aula 1:** telas, login/logout, primeiro CRUD e persistência.
2. **Aula 2:** segundo CRUD com relacionamento, catálogo integrado, pesquisa/filtros, cálculo e ViaCEP.
3. **Aula 3:** indicadores, responsividade, testes, documentação e apresentação.

## Checklist de entrega (pendente)

- [ ] Confirmar com o professor a participação de três integrantes.
- [ ] Criar site público e administração com login/logout simulado.
- [ ] Implementar os dois CRUDs, relacionamento e regras de exclusão.
- [ ] Integrar dados, pesquisa, filtro, cálculo, dashboard e ViaCEP.
- [ ] Validar formulários, tratar JSON inválido e mensagens de erro.
- [ ] Testar CEP válido/inválido/inexistente/erro de rede, tela pequena, login e persistência.
- [ ] Documentar testes (entrada, resultado esperado e obtido) em `docs/`.
- [ ] Documentar HTML/CSS/JS, front-end/back-end, DNS, HTTP/HTTPS, objeto/array/JSON e API.
- [ ] Incluir na documentação exemplos de `while`, `do...while`, `for`, `break/continue` e `switch`, sem forçar uso artificial na aplicação.
- [ ] Registrar fontes, ferramentas, divisão de trabalho e limitações.
- [ ] Treinar apresentação individual e exportar ZIP final.

## Trabalho em equipe

**Leia o [guide.md](guide.md)** para aprender o fluxo Git/GitHub. Cada integrante trabalha numa branch e abre **Pull Request** para revisão. Combinem antes os IDs dos elementos HTML, pois o JavaScript dependerá deles.

## Fonte

Planejamento baseado no enunciado entregue pelo professor: **“Trabalho final: site público e sistema de gestão integrado”**. Em caso de divergência, prevalece o enunciado.
