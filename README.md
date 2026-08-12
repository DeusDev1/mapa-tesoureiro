# Mapa do Tesoureiro — OAB/SP

Painel interativo de acompanhamento das visitas do **Dr. Alexandre de Sá (Diretor
Tesoureiro)** às **257 subseções** da OAB/SP, organizadas nas 21 Regiões Administrativas.

Versão **estática** (GitHub Pages) com dados no **Supabase**, protegida por login
(Supabase Auth) + Row Level Security. É um demo: para produção segura na infraestrutura da
OAB, existe a versão em servidor Node (a ser montada com o Dennis, se aprovado).

## Modelo de visitas — dois marcadores independentes

Cada subseção tem dois campos booleanos (uma subseção pode ter os dois marcados):

- **`visitou_subsecao`** — esteve na própria subseção
- **`visitou_outros`** — esteve em outro local da mesma cidade

Exibição: os dois marcados → **"Subseção + Outro local"**; só um → o rótulo
correspondente; nenhum → "Não visitada". Carga inicial (sem sobreposição): 189 na
subseção, 30 em outros locais, 38 não visitadas. Cobertura = subseções com alguma
presença ÷ total = **85%**.

## Agenda de visitas (OABCREED)

Ao expandir uma subseção dá para agendar **data/hora** e o **assunto** (padrão "OABCREED").
As visitas agendadas aparecem num painel na tela inicial e no botão **📅 Agenda** (lista
completa por data), além de uma etiqueta na linha da subseção. Uma visita agendada por
subseção (campos `agenda_data` e `agenda_assunto`).

## Filtro por ano (histórico 2022–2026)

O seletor **"Ano"** (nos filtros da lista) mostra a situação de cada subseção **por ano**,
derivada dos eventos datados da planilha. Em **"Todos"** o painel é o status atual editável;
ao escolher um **ano**, ele vira uma **visão de consulta (só leitura)** — os botões de
marcar e a agenda ficam ocultos — recalculando KPIs e lista para aquele ano.

## Arquivos

- `index.html` — o painel inteiro (HTML/CSS/JS, sem framework).
- `config.js` — URL e chave anon do **seu** projeto Supabase (preencher).
- `supabase-setup.sql` — cria tabela + auditoria + segurança (RLS) e popula as 257.
- `supabase-votacao.sql` — (opcional) tabela de votos das chapas por subseção.
- `supabase-visitas.sql` — (opcional) histórico datado por ano (filtro "Ano").
- `assets/` — logo e mapas (geral + por região).
- `manifest.json` — instalação como app no celular.
- **`GUIA-PASSO-A-PASSO.md`** — como publicar (Supabase + GitHub Pages), passo a passo.

## Como publicar

Siga o **`GUIA-PASSO-A-PASSO.md`**. Resumo: cria projeto Supabase novo → roda
`supabase-setup.sql` → cria usuários de login → preenche `config.js` → sobe no GitHub e
ativa o Pages.

## Segurança (resumo)

Sem login, a API não devolve nem grava nada. Logado, o usuário só **lê e atualiza** visitas
(nunca insere nem apaga subseções). A chave no navegador é a **anon/publishable**, pública
por natureza — a proteção real está no login + RLS.
