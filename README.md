# Chesszin

Treino de aberturas e puzzles de xadrez — os cavalos são capivaras. Site estático em `public/` (sem build).

- Rodar local: `python3 -m http.server -d public`
- Testar dados (aberturas legais, puzzles com mate forçado): `node test.mjs`
- Peças: cburnett (Colin M.L. Burnett, GPLv2+ / GFDL / BSD), extraídas de `@lichess-org/chessground`. Cavalos-capivara: desenho próprio.
- Publicar na Cloudflare Pages: `npx wrangler pages deploy` (usa `wrangler.toml`), ou no painel: Workers & Pages → Create → Pages → Connect to Git → este repo, sem comando de build, diretório de saída `public`.
