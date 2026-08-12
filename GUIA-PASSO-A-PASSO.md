# Guia de Implantação — Mapa do Tesoureiro (GitHub Pages + Supabase)

Passo a passo para colocar o painel do **Dr. Alexandre de Sá (Diretor Tesoureiro)** no ar,
de forma estática (GitHub Pages) e o mais segura possível para um demo (Supabase Auth + RLS).

Tempo estimado: ~20 minutos. Faça na ordem.

> **Importante:** use um **projeto Supabase NOVO**, só do Tesoureiro. Não reaproveite o
> projeto do Mapa do Presidente — as tabelas são diferentes e daria conflito.

---

## Passo 1 — Criar o projeto no Supabase

1. Acesse <https://supabase.com> e faça login.
2. **New project** → dê um nome (ex.: `mapa-tesoureiro`), escolha uma senha de banco e a
   região **South America (São Paulo)**. Crie.
3. Espere o projeto terminar de provisionar (1–2 min).

## Passo 2 — Criar a tabela + segurança + dados (um único SQL)

1. No projeto, abra **SQL Editor** → **New query**.
2. Abra o arquivo **`supabase-setup.sql`** (está nesta pasta), copie **tudo** e cole.
3. Clique em **Run**.

Isso cria a tabela `subsecoes` (com o campo de 3 estados: `subsecao` / `outros` / `nao`),
a tabela de `auditoria`, as políticas de segurança (RLS) e já popula as **257 subseções**
com a situação de visita do Dr. Alexandre (189 na subseção, 30 em outros locais, 38 não
visitadas).

Para conferir, rode:

```sql
select situacao, count(*) from public.subsecoes group by situacao order by 1;
-- esperado: nao=38, outros=30, subsecao=189
```

## Passo 2b — (Opcional) Carregar os votos das chapas

Se quiser mostrar "Venceu/Perdeu" e os votos por chapa em cada subseção:

1. Ainda no **SQL Editor**, abra o arquivo **`supabase-votacao.sql`**, copie tudo e cole.
2. Clique em **Run**. Isso cria a tabela `votacao` e carrega as 1.542 linhas.

Sem este passo o painel funciona igual, só não exibe a parte de votação.

## Passo 2c — (Opcional) Carregar o histórico por ano

Para habilitar o filtro **"Ano"** (2022–2026, só leitura):

1. No **SQL Editor**, abra **`supabase-visitas.sql`**, copie tudo e cole.
2. Clique em **Run**. Cria a tabela `visitas_ano` e carrega o histórico datado.

Sem este passo o painel funciona igual, só sem o seletor de ano.

## Passo 3 — Criar os usuários de login

1. **Authentication** (menu lateral) → aba **Users** → **Add user** → **Create new user**.
2. Preencha **Email** e **Password** e **marque "Auto Confirm User"** (cria já confirmado,
   sem precisar validar e-mail).
3. Crie os usuários que quiser (ex.: você/administrador e a assessora do Dr. Alexandre).

Anote as senhas com segurança.

## Passo 4 — Desligar o cadastro público (camada extra)

1. **Authentication** → **Sign In / Providers** → **Email**.
2. Deixe **Email** habilitado como método de login, mas **desative** "Allow new users to
   sign up" / "Enable sign ups". Assim só existem os usuários que você criou.

## Passo 5 — Preencher o `config.js`

1. No Supabase: **Project Settings → API**. Copie:
   - **Project URL** (ex.: `https://xxxxxxxx.supabase.co`)
   - a chave **publishable / anon** (NUNCA a `service_role`).
2. Abra o arquivo **`config.js`** desta pasta e cole nos campos:

```js
window.APP_CONFIG = {
  SUPABASE_URL: "https://xxxxxxxx.supabase.co",
  SUPABASE_ANON_KEY: "sb_publishable_...."
};
```

## Passo 6 — Publicar no GitHub Pages

1. Crie um repositório novo no seu GitHub (ex.: `mapa-tesoureiro`).
2. Suba **todo o conteúdo desta pasta** para o repositório. Pela linha de comando:

```bash
cd ~/Documents/Claude/mapa-tesoureiro
git init
git add .
git commit -m "Mapa do Tesoureiro — demo"
git branch -M main
git remote add origin https://github.com/SEU_USUARIO/mapa-tesoureiro.git
git push -u origin main
```

3. No GitHub: **Settings → Pages** → em **Build and deployment**, **Source = Deploy from a
   branch**, **Branch = `main`**, pasta **`/ (root)`** → **Save**.
4. Aguarde ~1 min. O endereço aparece na mesma página (ex.:
   `https://SEU_USUARIO.github.io/mapa-tesoureiro/`).

## Passo 7 — Testar

1. Abra o endereço do Pages. Deve aparecer a **tela de login** (sem login, nada de dados). ✔
2. Entre com um usuário → o painel carrega com os dados do Dr. Alexandre. ✔
3. Confira os indicadores no topo: **Cobertura 85%**, **Visitou a subseção 189**,
   **Outros locais 30**, **Não visitadas 38**. ✔
4. Clique numa subseção → aparecem os 3 botões (Visitou a subseção / Outros locais / Não
   visitou). Mude uma e recarregue: deve persistir. ✔
5. **Sair** → volta pra tela de login. ✔

---

## Segurança deste demo (resumo honesto)

- A chave **anon** fica no navegador — isso é normal e esperado num site estático. A
  proteção real vem do **login (Supabase Auth)** + **RLS**: sem login, a API não devolve
  nem grava nada; logado, só dá para **ler e atualizar** (nunca inserir/apagar subseções).
- É seguro para um **demo**. Não é o nível da versão Node (servidor próprio), onde nada
  sensível chega ao navegador — essa é a que, se o Dr. Alexandre aprovar, montamos depois
  com o Dennis para rodar no banco da OAB.

## Trocar/gerenciar senhas

**Authentication → Users →** clique no usuário → **Reset password**.
