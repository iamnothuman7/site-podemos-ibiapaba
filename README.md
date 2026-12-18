# Site Podemos Ibiapaba

Home nova do Podemos Ibiapaba (Serra da Ibiapaba — CE), em
**https://podemosibiapaba.duckdns.org/**.

Site estático puro — sem build, sem dependências. O que está neste
repositório é exatamente o que vai para o ar.

## Estrutura

```
index.html        página inicial (HTML + CSS + JS, mapa 3D da serra;
noticias/ projetos/ fundacao/ filiacao/  páginas internas migradas
assets/site.css + assets/site.js  sistema visual das internas
                  a foto do hero — Parque Nacional de Ubajara,
                  Wikimedia Commons, licença livre — vai embutida
                  no próprio arquivo)
assets/
  site.css                    sistema visual + logo oficial sem fundo (SVG embutido)
  site.js                     nav, menu mobile, filtros e formulários
  mapa-ibiapaba.js            mapa 3D com limites municipais reais (IBGE)
  three.min.js                Three.js local (mapa sem depender de CDN)
  favicon.svg                 balão "20" do Podemos
screenshots/      prévias de revisão (gitignored, não vão para o site)
```

## Deploy

Automático, no mesmo estilo do Prevoga: push na branch `main` deste
repositório (`github.com/iamnothuman7/site-podemos-ibiapaba`) e o
servidor (187.77.60.248) puxa sozinho via cron, servindo a raiz do
repositório no domínio `podemosibiapaba.duckdns.org`.

Para editar: altere `index.html`, confira localmente abrindo o arquivo
no navegador e faça push. Nada de build.

## Estado atual / próximos passos

- Migração completa do site antigo (18/12/2026): home, notícias (5
  artigos), projetos (3), ideia da população, fundação e filiação,
  com copy e imagens reais do site anterior (imagens referenciadas
  por URL do domínio antigo enquanto os binários não sobem no push).
- Filiação: todos os botões apontam para o formulário oficial do
  Podemos nacional, https://filiacao.podemos.org.br/ — a página
  `/filiacao/` é só apresentação, sem coleta de dados.
- Pendente: conectar o endpoint de envio do formulário de ideia
  (hoje mostra aviso honesto de que o envio está sendo conectado).
- Conteúdo é o real do site antigo — atualizar aqui conforme novas
  publicações saírem.
