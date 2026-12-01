<div align="center">

<img src="public/images/lastsave-logo-v4.png" alt="LastSave" width="100%">

### A história dos videogames, salva em um só lugar.

![HTML5](https://img.shields.io/badge/HTML5-E34F26?logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?logo=javascript&logoColor=black)
![Node.js](https://img.shields.io/badge/Node.js-339933?logo=nodedotjs&logoColor=white)
![Express](https://img.shields.io/badge/Express-000000?logo=express&logoColor=white)
![MySQL](https://img.shields.io/badge/MySQL-4479A1?logo=mysql&logoColor=white)
![Chart.js](https://img.shields.io/badge/Chart.js-FF6384?logo=chartdotjs&logoColor=white)
![Licença](https://img.shields.io/badge/licen%C3%A7a-MIT-green)

[Sobre](#-sobre-o-projeto) •
[Funcionalidades](#-funcionalidades) •
[Tecnologias](#-tecnologias) •
[Como rodar](#-como-rodar) •
[Banco de dados](#-banco-de-dados) •
[Rotas da API](#-rotas-da-api) •
[Problemas comuns](#-problemas-comuns)

</div>

---

## 🎮 Sobre o projeto

O **LastSave** é um site no formato de blog/artigo sobre a **história dos videogames**: dos laboratórios dos anos 50 até os consoles de hoje, passando pelos jogos clássicos que ditaram as regras da indústria.

Foi desenvolvido como **Projeto Individual da SPTech (2026.2)**, com visual inspirado na estética **Frutiger Aero / anos 2000**. A ideia é simples: preservar a memória dos games e mostrar que jogo bom é feito com cuidado, não só pensando em vender.

> A página inicial é pública. As demais páginas são liberadas depois do cadastro e login.

---

## ✨ Funcionalidades

O site é dividido em "levels", como num jogo:

| Level | Página | O que tem |
|:-----:|--------|-----------|
| 🏠 | **Início** (`index.html`) | Apresentação do LastSave, o que tem lá dentro e no que o projeto acredita |
| 1 | **História dos Games** (`historia.html`) | Linha do tempo dos videogames, a guerra dos consoles e um botão de **curiosidade aleatória** |
| 2 | **Jogos que moldaram a indústria** (`jogos.html`) | Zelda: Ocarina of Time, Metroid, Castlevania: SOTN, Minecraft e Pokémon |
| 3 | **Minha História** (`minha-historia.html`) | Como os videogames entraram na vida do autor e os jogos que marcaram |
| 4 | **Quiz + Dashboard** (`quiz.html`) | Quiz com pontuação por dificuldade e uma dashboard com os resultados |

### 🧠 Quiz

- **20 perguntas por partida**, sorteadas de um banco com mais de 40 questões:
  - 14 sobre **história dos games**
  - 6 sobre **o criador do site**
- Cada pergunta tem uma dificuldade, que vale pontos diferentes:

| Dificuldade | Pontos |
|-------------|:------:|
| 🟢 Fácil    | 10 |
| 🟡 Média    | 20 |
| 🔴 Difícil  | 30 |

### 📊 Dashboard

Depois de cada partida, o resultado é salvo no banco e a dashboard mostra:

- **Indicadores (KPIs):** total de tentativas, melhor pontuação, média de acertos, última tentativa e curiosidades sorteadas
- **Gráfico de linha:** pontos em cada tentativa
- **Gráfico de barras:** seus acertos comparados com a média de todos os jogadores

<div align="center">
<img src="public/images/printquiz.png" alt="Quiz e Dashboard do LastSave" width="90%">
</div>

---

## 🛠 Tecnologias

| Camada | Tecnologia |
|--------|------------|
| Front-end | HTML5, CSS3, JavaScript puro |
| Gráficos | [Chart.js](https://www.chartjs.org/) (via CDN) |
| Back-end | Node.js + Express |
| Banco de dados | MySQL (driver `mysql2`) |
| Configuração | `dotenv` (variáveis em `.env.dev` / `.env`) |
| Base da API | **web-data-viz** da SPTech (documentação em [`documentacao-api/`](documentacao-api/)) |

---

## 🚀 Como rodar

### 1. Pré-requisitos

Antes de começar, você precisa ter instalado:

- [Node.js](https://nodejs.org/) (versão LTS)
- [MySQL Server](https://dev.mysql.com/downloads/mysql/) + [MySQL Workbench](https://dev.mysql.com/downloads/workbench/)
- [Git](https://git-scm.com/)

Para conferir se o Node está instalado, rode no terminal:

```bash
node -v
npm -v
```

### 2. Clonar o repositório

```bash
git clone https://github.com/pietrogds/LastSave.git
cd LastSave
```

### 3. Instalar as dependências

```bash
npm install
```

Isso cria a pasta `node_modules` com o Express, o mysql2, o dotenv e o resto.

### 4. Criar o banco de dados

1. Abra o **MySQL Workbench** e conecte no seu servidor local.
2. Abra o arquivo [`src/database/script-tabelas.sql`](src/database/script-tabelas.sql).
3. Execute os comandos **um de cada vez** (coloque o cursor no comando e aperte `Ctrl + Enter`), nessa ordem:
   1. `CREATE DATABASE lastsave;` e `USE lastsave;`
   2. `CREATE TABLE usuario`
   3. `CREATE TABLE resultado_quiz`
   4. `CREATE TABLE resultado_facil`, `resultado_media` e `resultado_dificil`
   5. `CREATE TABLE sorteio_curiosidade`
   6. O `INSERT` do usuário de teste (opcional)

> ⚠️ **Não rode o script inteiro de uma vez** (`Ctrl + Shift + Enter`). As linhas `Para o Linux :` são versões em uma linha só dos mesmos comandos, para quem usa o MySQL pelo terminal. Use uma versão **ou** a outra.

### 5. Configurar o `.env.dev`

Abra o arquivo `.env.dev` na raiz do projeto e coloque os dados do **seu** MySQL:

```env
AMBIENTE_PROCESSO=desenvolvimento

# Configurações de conexão com o banco de dados
DB_HOST=localhost
DB_DATABASE='lastsave'
DB_USER='seu_usuario'
DB_PASSWORD='sua_senha'
DB_PORT=3306

# Configurações do servidor de aplicação
APP_PORT=8080
APP_HOST=localhost
```

> 💡 Se a senha tiver caracteres especiais (`#`, `@`, `!`...), deixe ela entre `'aspas'`.

### 6. Iniciar o servidor

```bash
npm start
```

Ou, para o servidor reiniciar sozinho a cada alteração no código:

```bash
npm run dev
```

Se tudo deu certo, o terminal mostra o banner do **LASTSAVE** e o endereço do site.

### 7. Acessar o site

Abra no navegador:

```
http://localhost:8080
```

Crie uma conta em **Cadastro** ou, se rodou o `INSERT` do script, entre com o usuário de teste:

| E-mail | Senha |
|--------|-------|
| `teste@lastsave.com` | `123456` |

---

## 🗄 Banco de dados

O banco `lastsave` tem 6 tabelas. Cada tentativa do quiz gera um registro em `resultado_quiz` e um registro em cada tabela de dificuldade.

```mermaid
erDiagram
    usuario ||--o{ resultado_quiz : "faz"
    usuario ||--o{ sorteio_curiosidade : "sorteia"
    resultado_quiz ||--|| resultado_facil : "tem"
    resultado_quiz ||--|| resultado_media : "tem"
    resultado_quiz ||--|| resultado_dificil : "tem"

    usuario {
        INT id PK
        VARCHAR nome
        VARCHAR sobrenome
        VARCHAR email
        VARCHAR senha
        DATETIME dt_cadastro
    }
    resultado_quiz {
        INT id PK
        INT acertos
        INT acertos_historia
        INT acertos_criador
        INT pontos
        INT total_perguntas
        DATETIME dt_resposta
        INT fk_usuario FK
    }
    resultado_facil {
        INT id PK
        INT acertos
        INT total_questoes
        INT pontos
        INT fk_resultado FK
    }
    resultado_media {
        INT id PK
        INT acertos
        INT total_questoes
        INT pontos
        INT fk_resultado FK
    }
    resultado_dificil {
        INT id PK
        INT acertos
        INT total_questoes
        INT pontos
        INT fk_resultado FK
    }
    sorteio_curiosidade {
        INT id PK
        INT numero_curiosidade
        DATETIME dt_sorteio
        INT fk_usuario FK
    }
```

---

## 🔌 Rotas da API

| Método | Rota | O que faz |
|:------:|------|-----------|
| `POST` | `/usuarios/cadastrar` | Cadastra um novo usuário |
| `POST` | `/usuarios/autenticar` | Faz o login e devolve os dados do usuário |
| `POST` | `/quiz/registrar` | Salva o resultado de uma partida (geral + por dificuldade) |
| `GET`  | `/quiz/tentativas/:idUsuario` | Lista todas as tentativas de um usuário |
| `GET`  | `/quiz/media-geral` | Média de acertos de todos os jogadores |
| `POST` | `/curiosidade/registrar` | Salva uma curiosidade sorteada |
| `GET`  | `/curiosidade/total/:idUsuario` | Total de curiosidades sorteadas pelo usuário |

O caminho de cada requisição segue o padrão da web-data-viz:

```
HTML/JS (fetch) → routes → controllers → models → MySQL
```

---

## 📁 Estrutura de pastas

```
LastSave/
├── app.js                   # Ponto de entrada do servidor (Express)
├── package.json             # Dependências e scripts (npm start / npm run dev)
├── .env.dev                 # Variáveis de ambiente (desenvolvimento)
│
├── public/                  # Front-end (servido como arquivos estáticos)
│   ├── index.html           # Página inicial (pública)
│   ├── login.html
│   ├── cadastro.html
│   ├── historia.html        # Level 1
│   ├── jogos.html           # Level 2
│   ├── minha-historia.html  # Level 3
│   ├── quiz.html            # Level 4 (quiz + dashboard)
│   ├── css/                 # style.css e login.css
│   ├── js/                  # sessao, historia, jogos, quiz, dashboard...
│   └── images/              # Logos, fundos e imagens das páginas
│
├── src/                     # Back-end
│   ├── routes/              # Define as URLs da API
│   ├── controllers/         # Valida os dados recebidos
│   ├── models/              # Monta e executa os comandos SQL
│   └── database/
│       ├── config.js        # Conexão com o MySQL
│       └── script-tabelas.sql
│
└── documentacao-api/        # Documentação original da web-data-viz (SPTech)
```

---

## 🧯 Problemas comuns

<details>
<summary><b>O site não abre em <code>localhost:3333</code></b></summary>

A porta do projeto é a **8080** (definida em `APP_PORT` no `.env.dev`). Acesse `http://localhost:8080`.
</details>

<details>
<summary><b><code>Access denied for user</code> ao fazer login ou cadastro</b></summary>

O usuário ou a senha do MySQL no `.env.dev` estão errados. Confira `DB_USER` e `DB_PASSWORD` e reinicie o servidor.
</details>

<details>
<summary><b><code>Unknown database 'lastsave'</code></b></summary>

O banco ainda não foi criado. Rode o `CREATE DATABASE lastsave;` do script SQL (passo 4).
</details>

<details>
<summary><b><code>Table 'lastsave.resultado_quiz' doesn't exist</code></b></summary>

Falta criar alguma tabela. Volte ao passo 4 e rode todos os `CREATE TABLE`.
</details>

<details>
<summary><b>Erro de coluna desconhecida (<code>acertos_historia</code>, <code>pontos</code>...)</b></summary>

Sua tabela `resultado_quiz` foi criada com uma versão antiga do script. No final do `script-tabelas.sql` tem os `ALTER TABLE` que adicionam as colunas novas.
</details>

<details>
<summary><b><code>EADDRINUSE: address already in use</code></b></summary>

Já tem outro programa usando a porta 8080. Feche o outro servidor ou troque o `APP_PORT` no `.env.dev`.
</details>

<details>
<summary><b><code>Cannot find module 'express'</code></b></summary>

As dependências não foram instaladas. Rode `npm install` na pasta do projeto.
</details>

---

## 👤 Autor

Feito por **[pietrogds](https://github.com/pietrogds)** como Projeto Individual da **SPTech (São Paulo Tech School)**.

A estrutura de back-end (login e cadastro) é baseada na API **web-data-viz** da SPTech.

## 📄 Licença

Distribuído sob a licença **MIT**. Veja o arquivo [`LICENSE`](LICENSE) para mais detalhes.

<div align="center">

---

**LastSave 2026** • *Não deixe a história dos games virar um save perdido.* 💾

</div>
