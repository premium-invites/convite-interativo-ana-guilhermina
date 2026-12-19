# Ana Guilhermina — Premium Invites

## Publicação do convite
O site estático continua em GitHub Pages. Não substitua nem remova as artes existentes.
O modo de confirmação está ativado para a lista Supabase.

## Configuração do Supabase — ordem obrigatória
1. Abra o projeto Supabase já usado pelo Premium Invites Studio.
2. Em **SQL Editor**, execute primeiro `sql/01-estrutura-rsvp.sql` (é idempotente para as tabelas existentes).
3. Em **SQL Editor**, execute `supabase/migrations/202612180001_rsvp_ana.sql`.
4. Em **Edge Functions**, crie/publice a função `rsvp-v18` usando o arquivo `supabase/functions/rsvp-v18/index.ts`.
5. Desative **Verify JWT** para essa função. A função valida token aleatório por convidado e o token privado do painel.
6. Confira as secrets do projeto: `SUPABASE_URL`, `SUPABASE_PUBLISHABLE_KEYS` (ou `SUPABASE_ANON_KEY`) e `SUPABASE_SECRET_KEYS` (ou `SUPABASE_SERVICE_ROLE_KEY`). Nunca coloque a chave secreta no site.
7. O SQL deixa notificações de e-mail desativadas. Não precisa configurar Resend para testar RSVP.

## Dados já alinhados
- Evento: `ana-guilhermina-19-02-2027`
- Função: `rsvp-v18`
- Acompanhantes: até 3 adicionais ao titular.
- Nome e parentesco de cada acompanhante obrigatórios.
- Faixa etária do titular e de cada acompanhante obrigatória (0–10, 11–17, 18+).
- O convidado pode alterar a resposta no mesmo navegador.
- Lista privada: use o SQL `sql/04-gerar-link-privado-painel.sql` já preenchido para este convite. Execute e guarde o link retornado; não o publique no site. Guarde o link retornado; não o publique no site.

## Teste
1. Publique os arquivos do site no GitHub Pages.
2. Abra o convite num navegador em que ainda não confirmou presença.
3. Faça uma confirmação com 1 titular e 1–3 acompanhantes.
4. Confira se o painel lista cada pessoa, vínculo e faixa etária.
5. Abra novamente no mesmo navegador, altere a resposta e confirme a atualização.
6. Teste também uma resposta negativa e confira que não ficam acompanhantes vinculados.

## Importante
O convite não pode ser considerado testado em produção até executar o SQL e publicar a Edge Function no Supabase. Este repositório contém os arquivos para isso; o deploy do Supabase é uma ação separada no seu painel.
