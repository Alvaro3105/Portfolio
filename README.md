# Álvaro Pires — Portfólio

Portfólio profissional de **Álvaro Pires de Souza**, desenvolvedor de software em início de carreira, com foco em backend, engenharia de software e dados.

**Acesse:** https://alvaro3105.github.io/Portfolio/

## Sobre o projeto

Site estático, de uma página, feito sem frameworks e sem etapa de build, publicado no GitHub Pages.
A identidade visual usa um tema escuro em grafite com um único acento âmbar (referência discreta ao terminal), tipografia Bricolage Grotesque + IBM Plex Sans + IBM Plex Mono e uma grade pontilhada como elemento gráfico.

### Seções

1. **Início:** apresentação, chamada para projetos e contato e um terminal com commits reais do ExplAIner.
2. **Sobre:** trajetória, áreas de interesse e informações rápidas.
3. **Tecnologias:** agrupadas por categoria, com um indicador honesto: *aplicado em projetos* ou *fundamentos/em estudo* (sem porcentagens).
4. **Projetos:** ExplAIner em destaque (galeria, problema, funcionalidades e participação), Helpdesk API, Números que Falam (IBGE) e outros estudos.
5. **Formação:** COTEMIG e PUC Minas, cursos e certificados (com PDFs) e eventos.
6. **Contato:** e-mail com botão de copiar, LinkedIn, GitHub e currículo em PDF.

### Recursos

- Layout responsivo (testado de 360 px a 1440 px), sem rolagem horizontal.
- Menu mobile acessível (`aria-expanded`, fecha com Esc, com clique fora ou ao escolher um link).
- Link do menu destacado conforme a seção visível.
- Animações discretas que respeitam `prefers-reduced-motion`; o conteúdo continua visível sem JavaScript.
- Link para pular ao conteúdo, foco visível e contraste AA em todas as cores de texto.
- SEO: `title`/`description`, canonical, Open Graph e Twitter Card com imagem própria (1200×630), dados estruturados (`Person`), `robots.txt` e `sitemap.xml`.
- Imagens em WebP, com dimensões declaradas e carregamento tardio.

## Estrutura

```text
Portfolio/
├── index.html                 # todo o conteúdo (HTML semântico)
├── assets/
│   ├── css/style.css          # tokens de design, componentes e responsividade
│   ├── js/main.js             # menu, seção ativa, galeria, copiar e-mail, animações
│   ├── images/
│   │   ├── projetos/          # capturas do ExplAIner
│   │   ├── eventos/           # fotos de eventos
│   │   ├── retrato.webp
│   │   ├── og-image.png       # imagem de compartilhamento
│   │   ├── favicon.svg
│   │   └── apple-touch-icon.png
│   └── docs/                  # currículo e certificados em PDF
├── robots.txt
└── sitemap.xml
```

## Como atualizar

- **Textos e projetos:** tudo está em `index.html`. Cada projeto secundário é um `<article class="project">`; copie um bloco existente para criar outro.
- **Tecnologias:** em `#tecnologias`, use `class="used"` para o que já foi aplicado em projetos e `class="study"` para fundamentos em estudo.
- **Cores e tipografia:** altere os tokens no início de `assets/css/style.css` (`:root`).
- **Currículo:** substitua `assets/docs/Curriculo_Alvaro_Pires_de_Souza.pdf` mantendo o mesmo nome.
- **Data no sitemap:** atualize `lastmod` em `sitemap.xml` quando fizer mudanças grandes.

## Executar localmente

```bash
git clone https://github.com/Alvaro3105/Portfolio.git
cd Portfolio
python -m http.server 8000
```

Acesse `http://localhost:8000`.

## Publicação

O site é publicado pelo GitHub Pages a partir da branch e da pasta definidas em *Settings → Pages* (por padrão, `main` e `/ (root)`). Basta enviar as alterações para essa branch; não há build. Todos os caminhos são relativos, então o site funciona em `/Portfolio/`.

## Contato

- LinkedIn: [alvaro-pires-de-souza](https://www.linkedin.com/in/alvaro-pires-de-souza/)
- GitHub: [Alvaro3105](https://github.com/Alvaro3105)
- E-mail: ap4321316@gmail.com
