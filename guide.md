# Guia de Git e GitHub — TechStore

Este guia foi feito especialmente para **Adriel (HTML)** e **Rabuske (CSS/Bootstrap)**, que ainda estão aprendendo Git/GitHub. Ariel ficará responsável principalmente pelo JavaScript.

## 1. O básico

- **Git:** registra alterações e permite voltar no histórico.
- **GitHub:** hospeda o projeto e possibilita colaboração.
- **Repositório:** pasta do projeto com histórico.
- **Commit:** registro de alterações acompanhado de uma mensagem.
- **Branch:** ramificação independente para desenvolver sem modificar a principal.
- **main:** branch principal, que deve permanecer estável.
- **Pull Request (PR):** pedido para revisar e juntar uma branch à `main`.

**Combinado da equipe:** não enviar alterações diretamente para a `main`; desenvolver em branches e abrir PRs.

## 2. Preparação (apenas uma vez)

1. Criem contas em https://github.com/ e informem os usuários ao Ariel para receberem convites de colaboradores. **Um repositório público não permite que qualquer pessoa faça push.**
2. Instalem o [Git](https://git-scm.com/downloads) e o [VS Code](https://code.visualstudio.com/).
3. No VS Code, abram **Terminal → New Terminal** e confirmem:

```bash
git --version
```

4. Configurem a identidade de cada um (substituir pelos próprios dados; pode ser e-mail privado `noreply` do GitHub):

```bash
git config --global user.name "Seu Nome"
git config --global user.email "seu-email@example.com"
```

Ao enviar código pela primeira vez, a autenticação pode ocorrer por navegador/Git Credential Manager. **Não compartilhem tokens ou senhas.**

## 3. Clonando o projeto pela primeira vez

```bash
git clone https://github.com/ArielGColeto/trabalho-final-web.git
cd trabalho-final-web
code .
```

Se `code .` não funcionar, abram a pasta manualmente no VS Code. O `clone` é necessário somente na primeira vez.

## 4. Começando uma tarefa

Antes de criar uma branch, atualizem a principal:

```bash
git switch main
git pull --ff-only origin main
```

Para Adriel começar o HTML:

```bash
git switch -c feat/html-inicial
```

Para Rabuske começar o CSS:

```bash
git switch -c feat/css-inicial
```

**Cada um usa seu próprio nome de branch.** Em tarefas futuras, criem branches novas, por exemplo `feat/formulario-produtos` ou `style/layout-mobile`.

## 5. Salvando mudanças

Depois de criar ou editar os arquivos:

```bash
git status
git add index.html login.html admin.html
git commit -m "feat: cria estrutura das paginas HTML"
```

Esse exemplo é para Adriel, **somente depois de criar esses arquivos**. Para Rabuske, o equivalente pode ser:

```bash
git status
git add css/style.css
git commit -m "style: adiciona estilos iniciais"
```

Dica: a aba *Source Control* do VS Code também mostra os arquivos modificados e permite registrar commits.

Prefixos úteis: `feat:` (nova função/tela), `style:` (estilo), `fix:` (correção), `docs:` (documentação) e `chore:` (organização).

## 6. Enviando ao GitHub

Primeira publicação da branch do Adriel:

```bash
git push -u origin feat/html-inicial
```

Primeira publicação da branch do Rabuske:

```bash
git push -u origin feat/css-inicial
```

Em novos commits na **mesma branch**, basta `git push`.

**Diferença:** `commit` salva no computador, enquanto `push` envia ao GitHub.

## 7. Abrindo Pull Request

1. Abram https://github.com/ArielGColeto/trabalho-final-web.
2. Quando aparecer **Compare & pull request**, cliquem; ou acessem **Pull requests → New pull request**.
3. Escolham **base: main** e **compare: sua branch**.
4. Descrevam o que fizeram e como testaram.
5. Cliquem em **Create pull request** e enviem o link ao Ariel.
6. Aguardem a revisão antes do merge.

Se precisarem corrigir algo, alterem **a mesma branch**, façam novo commit e push. O Pull Request será atualizado.

## 8. Após a integração do PR

Para iniciar a próxima tarefa:

```bash
git switch main
git pull --ff-only origin main
git switch -c feat/proxima-tarefa
```

Não reutilizem uma branch antiga já integrada para um trabalho diferente.

## 9. Problemas comuns

| Mensagem | O que fazer |
|---|---|
| `nothing to commit` | Verifiquem `git status`; talvez não haja mudanças. |
| `Author identity unknown` | Configurem `user.name` e `user.email`. |
| `Permission denied` ou erro 403 | Confiram o convite de colaborador e a autenticação. |
| `not a git repository` | Abram o terminal dentro da pasta clonada. |
| `src refspec ... does not match any` | Confiram a branch e se já existe um commit. |
| `rejected (non-fast-forward)` | Não usem força; avisem Ariel para verificar as mudanças remotas. |
| Conflito de merge | Não apaguem linhas ao acaso; resolvam juntos. |

**Nunca usem `git push --force`, `git reset --hard` ou apaguem a pasta `.git` para tentar consertar erros sem compreender suas consequências.**

## 10. Combinados importantes

- Adriel trabalha principalmente nas páginas HTML; Rabuske, nos estilos; Ariel, nos scripts.
- Antes de começar, combinem **IDs dos campos, nomes de classes e estrutura dos formulários**. O JavaScript precisa encontrar exatamente os IDs definidos no HTML.
- Não renomeiem IDs ou campos compartilhados sem conversar.
- Façam commits pequenos, com mensagens que expliquem a mudança.
- Testem no navegador antes de abrir PRs.
- Não enviem senhas, tokens, credenciais reais ou dados privados.
- Todos devem saber explicar o próprio código e a integração na apresentação final.
- Peçam ajuda mostrando **o comando e a mensagem completa do erro**, sem divulgar credenciais.

## 11. Cola rápida

```bash
# Para uma NOVA tarefa
git switch main
git pull --ff-only origin main
git switch -c feat/nome-da-tarefa

# Depois de programar
git status
git add caminho/do/arquivo
git commit -m "feat: descreve o trabalho"
git push -u origin feat/nome-da-tarefa

# No GitHub: abrir Pull Request para main.
```

**Importante:** o projeto é inicialmente apenas uma estrutura. A implementação será feita pela equipe ao longo das aulas.
