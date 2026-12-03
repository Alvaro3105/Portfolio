# Álvaro Pires · Portfólio

Site pessoal de **Álvaro Pires de Souza**, desenvolvedor de software em início de carreira.

**Acesse:** https://alvaro3105.github.io/Portfolio/

## Como o site é feito

Uma página só, em HTML, CSS e JavaScript, sem frameworks e sem etapa de build, publicada no GitHub Pages.
O visual usa azul cobalto no topo e no contato, fundo claro cor de papel no resto e um amarelo tirado da foto do DevFest. A fonte é a Archivo, mais larga nos títulos.

Seções, nesta ordem:

1. **Apresentação:** foto no DevFest Belo Horizonte, quem sou, o que procuro, links (GitHub, LinkedIn, currículo) e um aviãozinho que voa uma vez ao abrir a página.
2. **Projetos:** ExplAIner (com capturas de tela), Helpdesk API (com um trecho real do código), a análise do Censo 2022 (com um gráfico de barras feito com a própria tabela) e uma lista de outros trabalhos.
3. **Sobre mim:** trajetória, interesses e o que sei usar, separando o que já usei em projeto do que só estudei no curso.
4. **Formação:** COTEMIG, PUC Minas e certificados em PDF.
5. **Contato:** e-mail com botão de copiar, LinkedIn, GitHub e currículo.

Também tem: layout responsivo sem rolagem lateral, link para pular ao conteúdo, foco visível, textos alternativos nas imagens, metadados para buscadores e redes sociais (Open Graph), `robots.txt` e `sitemap.xml`.

## Estrutura

```text
Portfolio/
├── index.html              # todo o conteúdo
├── assets/
│   ├── css/style.css       # cores e fontes no :root, depois os estilos de cada seção
│   ├── js/main.js          # copiar o e-mail, voo do aviãozinho e ano do rodapé
│   ├── images/
│   │   ├── projetos/       # capturas do ExplAIner
│   │   ├── alvaro-devfest.webp  # foto da apresentação
│   │   ├── og-image.png    # imagem que aparece ao compartilhar o link
│   │   ├── favicon.png
│   │   └── apple-touch-icon.png
│   └── docs/               # currículo e certificados em PDF
├── robots.txt
└── sitemap.xml
```

## Como atualizar

- **Textos e projetos:** tudo fica em `index.html`. Cada projeto é um `<article class="project">`; copie um existente para criar outro.
- **O que sei usar:** na lista `.skills`, o texto principal é o que já foi usado em projeto e o `<span class="study">` é o que só foi estudado.
- **Cores e fontes:** variáveis no início de `assets/css/style.css`.
- **Currículo:** substitua `assets/docs/Curriculo_Alvaro_Pires_de_Souza.pdf` mantendo o nome.
- **Cache:** ao mudar o CSS ou o JS, aumente o número em `?v=` nas linhas que carregam esses arquivos no `index.html`, para o navegador baixar a versão nova.

## Rodar localmente

```bash
git clone https://github.com/Alvaro3105/Portfolio.git
cd Portfolio
python -m http.server 8000
```

Depois abra `http://localhost:8000`.

## Publicação

O GitHub Pages publica a branch definida em *Settings → Pages*. Hoje é a `portfolio-v2-selected`; a `main` tem o mesmo conteúdo.

## Contato

- LinkedIn: [alvaro-pires-de-souza](https://www.linkedin.com/in/alvaro-pires-de-souza/)
- GitHub: [Alvaro3105](https://github.com/Alvaro3105)
- E-mail: ap4321316@gmail.com
