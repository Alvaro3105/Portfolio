# Álvaro Pires · Portfólio

Site pessoal de **Álvaro Pires de Souza**, desenvolvedor de software em início de carreira.

**Acesse:** https://alvaro3105.github.io/Portfolio/

## Como o site é feito

Uma página só, em HTML, CSS e JavaScript puros: **sem frameworks, sem dependências e sem etapa de build**.
Os arquivos são publicados como estão no GitHub Pages. Fontes e ícones ficam no próprio repositório,
então o site não faz nenhuma requisição a outros domínios.

### Identidade visual

- **Fundo** em azul-marinho profundo (`#060b18`), com superfícies em camadas um pouco mais claras.
- **Azul royal** (`#2a5bea`) nos botões principais, **azul elétrico** (`#3d8bff`) em sinais e foco,
  **azul claro** (`#8cbcff`) em ícones e detalhes. Branco e cinzas equilibram o texto.
- Tipografia **Geist** (textos) e **Geist Mono** (rótulos técnicos), ambas com licença SIL OFL.
- Motivo de "planta técnica": grade fina que some nas bordas, cantos de visor na foto, numeração das seções.
- Todas as cores de texto passam o contraste WCAG AA sobre o fundo.

### Seções

1. **Hero:** nome, apresentação, botões, links e um diagrama animado do caminho de uma requisição
   (controller → service → repository → banco) com os arquivos reais do ExplAIner e do Helpdesk.
2. **Projetos:** o ExplAIner como estudo de caso (galeria de telas, problema, proposta, minha parte,
   funcionalidades e o fluxo de geração de questões), seguido de Helpdesk API, do desafio técnico de
   reservas e da análise do Censo 2022, cada um com um visual próprio. Depois, uma lista de outros trabalhos do curso.
3. **Sobre:** trajetória, princípios de trabalho e interesses.
4. **Tecnologias:** por categoria, separando o que já foi usado em projeto (borda contínua) do que só foi estudado (borda tracejada). Sem porcentagens.
5. **Formação:** COTEMIG (concluído) e PUC Minas (próxima etapa), mais os certificados em PDF.
6. **Contato:** e-mail com botão de copiar, LinkedIn, GitHub e currículo.

### Interações

Entrada do hero só com CSS, revelação suave dos blocos ao rolar, menu com indicador da seção atual,
menu de tela cheia no celular, abas da galeria e do diagrama (com setas do teclado), brilho que segue o
ponteiro em alguns blocos e gráfico de barras que se desenha ao aparecer. Tudo respeita a preferência
de **reduzir movimento**, e o conteúdo aparece mesmo **sem JavaScript**.

## Estrutura

```text
Portfolio/
├── index.html                 # todo o conteúdo
├── 404.html                   # página de endereço inexistente
├── site.webmanifest           # nome, cores e ícones do site
├── robots.txt · sitemap.xml   # buscadores
├── .nojekyll                  # o GitHub Pages publica os arquivos sem processar
└── assets/
    ├── css/
    │   ├── base.css           # TOKENS (cores, fontes, espaços), reset e utilitários
    │   ├── components.css     # botões, etiquetas, janelas, títulos de seção, revelação
    │   └── sections.css       # layout de cada seção, na ordem da página
    ├── js/
    │   ├── boot.js            # marca que há JavaScript (evita piscar o conteúdo)
    │   ├── main.js            # inicia os módulos
    │   └── modules/           # header, reveal, trace, gallery, copy, spotlight
    ├── fonts/                 # Geist e Geist Mono (woff2) + licença
    ├── icons/sprite.svg       # ícones (Simple Icons, CC0) e ícones de interface
    ├── images/                # foto, favicon, ícones, imagem de compartilhamento
    │   └── projetos/          # telas do ExplAIner (versões -sm e -lg)
    └── docs/                  # currículo e certificados em PDF
```

## Como atualizar

- **Textos:** tudo está em `index.html`, com comentários marcando cada seção.
- **Novo projeto em destaque:** copie um `<article class="project">` inteiro. Para alternar o lado da
  imagem, use `class="project project-flip"`. O visual pode ser uma janela (`.window`) com qualquer conteúdo.
- **Projeto menor:** acrescente um `<li>` em `.more-list`.
- **Tecnologias:** em cada `.stack-group`, `<li class="chip">` é "usei em projeto" e
  `<li class="chip chip-study">` é "estudei no curso". Quando passar a usar algo em um projeto,
  basta tirar o `chip-study`.
- **Ícones:** use `<svg class="icon"><use href="assets/icons/sprite.svg#python" /></svg>`.
  Os nomes disponíveis estão nos `id` de `assets/icons/sprite.svg`.
- **Cores e fontes:** variáveis no início de `assets/css/base.css`.
- **Currículo:** substitua `assets/docs/Curriculo_Alvaro_Pires_de_Souza.pdf` mantendo o nome.
- **Quando começar a PUC Minas:** atualize o card da formação (`.journey-next`), o marcador
  "você está aqui" (`.journey-now`) e a barra de status do hero.
- **Cache:** ao mudar CSS ou JS, aumente o número em `?v=` nas linhas que carregam esses arquivos
  no `index.html` (e no `404.html`), para o navegador baixar a versão nova.

## Rodar localmente

O site precisa ser servido por HTTP (os módulos JavaScript e o sprite de ícones não funcionam abrindo o arquivo direto).

```bash
git clone https://github.com/Alvaro3105/Portfolio.git
cd Portfolio
python -m http.server 8000
```

Depois abra `http://localhost:8000`.

## Publicação no GitHub Pages

O GitHub Pages publica a branch escolhida em **Settings → Pages → Build and deployment**
(*Source: Deploy from a branch*), na pasta raiz (`/`). Para publicar uma nova versão:

1. Junte as mudanças na branch que o Pages publica (por exemplo, a `main`), por pull request ou merge.
2. Confira em **Settings → Pages** se a branch e a pasta `/ (root)` estão selecionadas.
3. Aguarde de 1 a 2 minutos e abra o site. A aba **Actions** mostra o andamento da publicação.

Não há nada para compilar: o que está na branch é exatamente o que vai para o ar.

## Contato

- LinkedIn: [alvaro-pires-de-souza](https://www.linkedin.com/in/alvaro-pires-de-souza/)
- GitHub: [Alvaro3105](https://github.com/Alvaro3105)
- E-mail: ap4321316@gmail.com
