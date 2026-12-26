# Estante do Quadrinho

Aplicação estática em HTML, com autenticação e dados no Supabase. A interface inclui leitura de PDF e tentativa de leitura de arquivos CBZ/CBR.

## Publicação no Cloudflare Pages

Este repositório usa o modo avançado do Cloudflare Pages porque contém um `_worker.js` na raiz.

1. No Cloudflare, abra **Workers & Pages** e crie um projeto Pages conectado ao GitHub.
2. Selecione `matosnana0707-create/Gibiteca` e a branch de produção `main`.
3. Escolha **None** como preset de framework.
4. Deixe o comando de build vazio.
5. Configure o diretório de saída para a raiz do repositório ( `.` ).
6. Salve e publique.

O arquivo `_worker.js` deve permanecer dentro do diretório de saída. Ele disponibiliza o worker de `libarchive.js` na mesma origem do site e encaminha os demais pedidos aos arquivos estáticos do Pages.

## Supabase

A página usa a URL e a chave pública (anon) já presentes no código. Não adicione chaves `service_role` ou segredos ao HTML ou ao repositório.

O aplicativo atual usa o projeto Supabase `aurnfqpdqwszbdqjwfhm` e a tabela `public.docs`, além do bucket `arquivos`. Não substitua o projeto nem altere políticas/tabelas sem revisar a compatibilidade com o aplicativo.

## Testes necessários após a primeira publicação

- Abrir a página inicial e confirmar que os recursos estáticos carregam.
- Criar/entrar em uma conta e confirmar que o perfil carrega.
- Testar upload e leitura de um PDF.
- Testar upload e abertura de um CBZ e de um CBR de teste, verificando a resposta de `/worker-bundle.js`.
- Testar foto e banner de perfil e a lista de leitores/seguidores.

A migração ainda não deve substituir o site Netlify até que esses testes sejam concluídos.
