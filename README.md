# Site Podemos Ibiapaba

Home nova do Podemos Ibiapaba (Serra da Ibiapaba — CE), em
**https://podemosibiapaba.duckdns.org/**.

Site estático puro — sem build, sem dependências. O que está neste
repositório é exatamente o que vai para o ar.

## Estrutura

```
index.html        página inicial (HTML + CSS + JS em um arquivo;
                  a foto do hero — Parque Nacional de Ubajara,
                  Wikimedia Commons, licença livre — vai embutida
                  no próprio arquivo)
assets/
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

- Só a **home** é nova. Notícias, projetos, filiação, ideia da
  população e fundação ainda apontam para as páginas atuais em
  `podemosibiapaba.nabio.pro` (links absolutos no `index.html`).
- Etapa seguinte: migrar as páginas internas para este repositório e
  trocar os links absolutos por caminhos relativos.
- Conteúdo (notícias, projetos, valores) é o real do site atual —
  atualizar aqui conforme novas publicações saírem.
