// Configuração do painel — carregada antes do restante do app.
// A chave é a "publishable"/anon do Supabase (uso em frontend, pública por natureza).
// A segurança dos dados é garantida por login (Supabase Auth) + Row Level Security
// (ver supabase-setup.sql). Sem login, o painel não exibe nem altera nada.
//
// >>> IMPORTANTE: use um PROJETO SUPABASE NOVO, exclusivo do Mapa do Tesoureiro.
//     NÃO reaproveite o projeto do Mapa do Presidente (as tabelas são diferentes).
//     1) crie o projeto no supabase.com
//     2) rode o supabase-setup.sql no SQL Editor
//     3) copie a URL e a chave publishable/anon em: Project Settings > API
//        e cole abaixo.
window.APP_CONFIG = {
  // URL base do projeto (SEM /rest/v1 no final). Ex.: https://xxxxxxxx.supabase.co
  SUPABASE_URL: "https://splpfjztmwbdwvzslipj.supabase.co",
  SUPABASE_ANON_KEY: "sb_publishable_wKxeNdjFVUrSDVbKWurB3w_dHdiYsCe"
};
