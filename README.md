# Julio Cezar Dev - Site profissional

Site de apresentação dos serviços de criação de sites do Julio Cezar Dev: pacotes e valores, como funciona, segurança, projetos, dúvidas, termos e condições e política de privacidade.

É um site estático: só HTML, CSS e JavaScript puro, sem build, sem instalação e sem dependências. A única coisa carregada de fora são as fontes do Google Fonts (Bricolage Grotesque e Figtree). Se elas não carregarem, o site usa fontes do sistema.

## Estrutura

```
julio-cezar-dev/
├── index.html            Estrutura e conteúdo da página (textos, preços, termos e política)
├── 404.html              Página mostrada quando o endereço digitado não existe
├── css/
│   └── style.css         Todo o visual: cores, fontes, espaçamentos, animações e responsividade
├── js/
│   └── script.js         Todas as interações: abas, janelas, tema claro/escuro, animações ao rolar
├── assets/
│   ├── images/
│   │   └── og-image.jpg  Imagem de prévia para WhatsApp e redes sociais (1200x630)
│   └── icons/
│       ├── favicon.svg           Ícone da aba do navegador
│       ├── favicon-48.png        Ícone em PNG (usado por buscadores)
│       └── apple-touch-icon.png  Ícone ao salvar o site na tela inicial do iPhone
├── robots.txt            Permite que os buscadores leiam o site e indica o sitemap
├── sitemap.xml           Lista a página principal para os buscadores
└── README.md             Este arquivo
```

Observações:

- Os ícones de tela (WhatsApp, e-mail, GitHub, Instagram, setas etc.) ficam dentro do `index.html`, no bloco `<svg class="sprite">` logo após o `<body>`. Eles ficam embutidos de propósito: assim funcionam ao abrir o arquivo direto no computador e não dependem de outros arquivos.
- O `js/script.js` é carregado no `<head>`, sem `defer`, de propósito. A primeira parte dele aplica o tema escolhido e prepara as animações antes de a página aparecer, para não "piscar". A segunda parte (as interações) só roda quando o HTML terminou de carregar.
- No `index.html`, todos os caminhos são relativos (`css/style.css`, `js/script.js`, `assets/...`). Por isso a pasta pode ficar em qualquer lugar ou subpasta da hospedagem. A exceção é o `404.html`, que usa caminhos começando com `/` e só funciona quando o site está na raiz do endereço (como em `https://seu-projeto.pages.dev/`).
- Use sempre nomes de arquivo em minúsculas, sem espaços e sem acentos, e escreva os caminhos exatamente iguais aos nomes. O Windows aceita diferenças de maiúsculas e minúsculas que os servidores da internet não aceitam.

## Como abrir no computador

1. Extraia o ZIP.
2. Dê dois cliques em `index.html`. Ele abre no navegador.

Se preferir abrir como se estivesse na internet, entre na pasta e rode um servidor local:

```
python -m http.server 8000
```

Depois acesse `http://localhost:8000`.

Obs.: ao abrir direto do computador (`file://`), alguns navegadores não guardam a escolha de tema claro/escuro. Publicado na internet, ela é lembrada normalmente.

## Como publicar no Cloudflare Pages (endereço gratuito pages.dev)

O site é estático e não precisa de build. O Cloudflare Pages só publica o conteúdo da pasta, e o `index.html` precisa ficar na **raiz** do que for publicado.

### Antes de começar: onde fica o `index.html`

Dentro do ZIP, os arquivos estão numa pasta chamada `julio-cezar-dev/`. Envie para o GitHub **o conteúdo** dessa pasta (`index.html`, `404.html`, `css/`, `js/`, `assets/`, `robots.txt`, `sitemap.xml` e `README.md`), e não a pasta em si. Na página inicial do repositório, o `index.html` tem que aparecer ao lado de `css`, `js` e `assets`.

### Passo 1: colocar os arquivos no GitHub

1. Entre em https://github.com/new e crie um repositório (por exemplo, `julio-cezar-dev`). Pode ser público ou privado; o Cloudflare Pages aceita os dois.
2. Na página do repositório vazio, clique em **uploading an existing file**.
3. Abra a pasta `julio-cezar-dev` no computador, selecione **tudo o que está dentro dela** e arraste para a página do GitHub.
4. Role a página, clique em **Commit changes** e confira se o `index.html` aparece na raiz do repositório.

Pelo terminal, o equivalente (dentro da pasta `julio-cezar-dev`) é:

```
git init
git add .
git commit -m "Primeira versão do site"
git branch -M main
git remote add origin https://github.com/SEU-USUARIO/julio-cezar-dev
git push -u origin main
```

### Passo 2: criar o projeto no Cloudflare Pages

1. Crie uma conta gratuita em https://dash.cloudflare.com e entre.
2. Vá em **Workers & Pages** > **Create application** > aba **Pages** > **Import an existing Git repository** (ou **Connect to Git**).
3. Entre com o GitHub, autorize o Cloudflare, escolha o repositório e clique em **Begin setup**.
4. Preencha assim:

| Campo | Valor |
| --- | --- |
| Project name | o nome que vira o endereço (use letras minúsculas, números e hífens). O endereço será `https://NOME.pages.dev` |
| Production branch | `main` |
| Framework preset | `None` |
| Build command | `exit 0` (o Cloudflare recomenda isso para sites sem build; deixar vazio também funciona) |
| Build output directory | `/` (a raiz do repositório). Se você enviou a pasta `julio-cezar-dev` inteira em vez do conteúdo, escreva `julio-cezar-dev` |

5. Clique em **Save and Deploy** e espere terminar. O endereço final aparece no painel. Se o nome escolhido já estiver em uso por outra pessoa, o endereço pode sair diferente do esperado, então copie o que o painel mostrar.

### Passo 3: conferir o site publicado

Abra o endereço e confira:

- a página abre com o visual completo (cores, fontes e ícones);
- o botão de tema claro/escuro, as abas, as janelas de pacotes, Termos e Privacidade funcionam;
- `https://NOME.pages.dev/robots.txt` abre um texto;
- `https://NOME.pages.dev/qualquer-coisa` mostra a página "Página não encontrada" do site (é o `404.html`).

### Passo 4: ajustes que dependem do endereço

O site já vem com a URL canônica, a imagem de prévia, o `sitemap.xml` e o `robots.txt` configurados para o endereço `https://julio-cezar-dev.juliocezar.workers.dev/`. Se o seu endereço final for outro, siga a seção **SEO e compartilhamento** mais abaixo. Também vale pedir a revisão do texto da Política de privacidade, que cita a plataforma de hospedagem do site (Cloudflare Pages).

### Como atualizar o site depois

Edite ou envie arquivos no GitHub (ícone de lápis no arquivo, ou **Add file** > **Upload files**). Cada alteração salva na branch `main` gera um novo deploy automático, que você acompanha na aba **Deployments** do projeto. Alterações em outras branches geram endereços de prévia, que o Cloudflare marca por padrão para não serem indexados pelos buscadores.

### Alternativa sem GitHub (envio direto)

Em **Workers & Pages** > **Create application** > **Get started** > **Drag and drop your files**, dê um nome ao projeto e arraste a pasta `julio-cezar-dev` já extraída do ZIP. Não envie o ZIP como está: dentro dele os arquivos ficam numa subpasta, e o `index.html` precisa estar na raiz do envio. Atenção: um projeto criado assim não pode ser trocado depois para a integração com GitHub. Se pretende usar o GitHub no futuro, comece pelo Passo 1.

### Como o Cloudflare Pages serve este site

- **Página 404:** sem um `404.html` na raiz, o Pages entende que o site é um aplicativo de página única e entrega a página inicial para qualquer endereço que não existe. Isso faria o Google enxergar vários endereços com o mesmo conteúdo. Com o `404.html`, endereços inexistentes mostram a página de erro e retornam o status 404.
- **Endereços com `.html`:** o Pages redireciona para a versão sem a extensão.
- **Cache:** não é preciso configurar nada. O Pages já cuida do cache e atualiza o conteúdo a cada deploy.
- **Todos os arquivos ficam públicos:** tudo o que estiver na raiz do repositório é publicado, inclusive este `README.md`. Ele não contém senhas nem chaves. Se não quiser publicá-lo, apague-o do repositório.
- **Limites do plano gratuito** (confira os valores atuais em https://developers.cloudflare.com/pages/platform/limits/): 500 builds por mês, até 20.000 arquivos por site e 25 MiB por arquivo. Este site usa 10 arquivos pequenos.
- **Domínio próprio:** pode ser adicionado depois, em **Custom domains** no projeto. Nesse caso, troque o endereço nas tags de SEO do `index.html`, no `robots.txt` e no `sitemap.xml` (veja a seção **SEO e compartilhamento**).

### Problemas comuns

- **Erro 404 ao abrir o `pages.dev`:** o `index.html` não está na raiz. Confira o repositório e o campo *Build output directory*.
- **Página sem estilo ou sem ícones:** a pasta `css`, `js` ou `assets` não foi enviada, ou o nome está diferente (maiúsculas, espaços, acentos).
- **Mudei o arquivo e o site não mudou:** espere o deploy terminar na aba **Deployments** e atualize a página com Ctrl+F5.
- **O painel não aceitou `/` em *Build output directory*:** tente `.` (um ponto).

### Outra opção: GitHub Pages

1. Envie os arquivos para um repositório, com o `index.html` na raiz.
2. Em Settings > Pages, escolha *Deploy from a branch*, a branch `main` e a pasta `/ (root)`.
3. O endereço sai no formato `https://usuario.github.io/repositorio/`. Nesse caso o `404.html` não funciona como está, porque seus caminhos começam com `/`.

## Como editar

- **Textos, preços e documentos legais:** `index.html`.
- **Cores e temas:** variáveis no começo de `css/style.css` (bloco `:root`, para o tema claro, e os blocos de tema escuro logo abaixo).
- **Dados dos pacotes mostrados na janela "Ver detalhes":** início do `js/script.js`, no objeto `D`.
- **Seus contatos:** WhatsApp, e-mail, Instagram e GitHub aparecem no `index.html`. Use a busca do editor para trocar todos de uma vez.

## Portfólio: imagens e links reais

Na aba "Projetos" cada card tem um espaço de imagem. Por enquanto ele mostra uma prévia ilustrativa (identificada na etiqueta "Prévia ilustrativa"), porque ainda não há capturas de tela reais.

- **Para colocar uma imagem real:** salve o arquivo em `assets/images/` e, dentro de `<div class="card-media">` no `index.html`, troque o bloco `<div class="thumb ...">` e a etiqueta `card-badge` por `<img src="assets/images/arquivo.jpg" alt="Descrição" loading="lazy" width="1280" height="800">`. Use imagens na proporção 16:10 para o melhor encaixe.
- **Para o botão "Visualizar projeto" abrir o site da demonstração:** troque o `href` do botão pelo endereço do projeto. Hoje ele abre o WhatsApp já com o nome do projeto na mensagem.

## Desempenho

**Como está hoje.** A página carrega 3 arquivos próprios (HTML, CSS e JavaScript, cerca de 26 KB no total com compressão), não tem imagens pesadas, bibliotecas nem rastreadores. A única dependência externa são as fontes do Google Fonts.

**Cuidados já aplicados:**
- As fontes carregam sem travar a primeira exibição da página (`rel="stylesheet" media="print" onload="this.media='all'"`, com a linha `<noscript>` logo abaixo como reserva). Se um dia trocar as fontes, altere o endereço **nas duas linhas**.
- Só os pesos de fonte realmente usados são pedidos ao Google (Bricolage Grotesque 700 e 800; Figtree 400, 500 e 600). Se passar a usar outro peso, inclua-o na URL, senão o navegador usa o mais próximo.
- O favicon em SVG não carrega mais metadados embutidos (de 7,9 KB para 110 bytes). O desenho é o mesmo.
- Efeito de entrada dos blocos: o aviso `will-change` agora só vale enquanto o bloco anima.

**Não vale a pena (medido):** minificar o CSS e o JS economizaria cerca de 1,1 KB depois da compressão, e deixaria o código ilegível para editar. Por isso os arquivos continuam legíveis.

**Depende de configuração externa ao publicar:**
- **Compressão e cache:** GitHub Pages e Cloudflare Pages já comprimem textos. O tempo de cache dos arquivos é definido pela hospedagem.
- **Fontes no próprio site (opcional):** baixar as fontes e servir pelo próprio site elimina a conexão com o Google e simplifica o texto da Política de privacidade. Exige baixar os arquivos das duas famílias nas versões variáveis e criar as regras `@font-face`.
- **Medição real:** depois de publicar, rode o PageSpeed Insights ou o Lighthouse com o endereço final. Os números dependem da hospedagem e da rede de cada visitante.

## Privacidade dos visitantes

O site não tem formulários, cookies de rastreamento nem ferramentas de análise. O navegador guarda somente a preferência de tema (chave `tema`) e carrega as fontes do Google Fonts. A plataforma onde o site for hospedado pode registrar dados técnicos de acesso (a Política de privacidade já cita isso); se trocar de plataforma, confira esse trecho. Se você adicionar algum recurso novo (formulário, Google Analytics, pixel etc.), atualize a Política de privacidade dentro do `index.html`.

## SEO e compartilhamento (Google, WhatsApp, redes sociais)

**O que já está pronto no `index.html`:** título e descrição da página, `lang="pt-BR"`, um único `<h1>` com hierarquia de títulos, tags Open Graph (título, descrição, tipo, idioma e nome do site), dados estruturados (JSON-LD) só com informações que já aparecem no site, ícones em PNG e `robots.txt` liberando a leitura.

**Endereço configurado:** `https://julio-cezar-dev.juliocezar.workers.dev/` (Cloudflare, `workers.dev`). Já estão ativos:

- no `index.html`: `<link rel="canonical">`, `og:url`, `og:image` (com tipo, 1200x630 e texto alternativo), `twitter:card` e `twitter:image`, todos com endereço absoluto, e `"url"` no JSON-LD;
- `sitemap.xml` na raiz, com a página principal (`lastmod` 2026-11-25);
- `robots.txt` com a linha `Sitemap:` apontando para o `sitemap.xml`.

**Se o endereço mudar** (por exemplo, ao ligar um domínio próprio em *Custom domains*), troque `https://julio-cezar-dev.juliocezar.workers.dev/` por `https://seudominio.com.br/` em quatro lugares: nas 4 tags do `index.html` (canonical, `og:url`, `og:image`, `twitter:image`), no `"url"` do JSON-LD, no `<loc>` do `sitemap.xml` e na linha `Sitemap:` do `robots.txt`.

**O que só você pode fazer (depende de contas externas):**

1. No Google Search Console, cadastre o site, confirme a propriedade, envie o `sitemap.xml` e use "Inspeção de URL" para pedir a indexação. O Google decide se e quando indexa.
2. Teste a prévia mandando o link para você mesmo no WhatsApp. O WhatsApp guarda prévias antigas por um tempo; se não atualizar, acrescente `?v=2` ao final do link só para o teste.
3. Se quiser que `/qualquer-coisa` mostre o `404.html` do site, confira no Cloudflare se o 404 personalizado das páginas estáticas está ligado (`not_found_handling = "404-page"`); sem isso, aparece a página de erro padrão da Cloudflare.

**Ao colocar imagens reais**, escreva um texto alternativo (`alt`) que descreva o que a imagem mostra, por exemplo `alt="Captura de tela do site de demonstração: Estética JC"`. Imagens só decorativas não precisam de `alt` descritivo. Os modelos estão nos comentários do `index.html`.

**Sobre resultados:** esses ajustes ajudam o Google a entender e exibir bem o site, mas não garantem indexação, posição na busca nem aumento de visitas ou vendas.
