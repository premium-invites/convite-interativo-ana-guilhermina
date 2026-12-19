# Ana Guilhermina — Premium Invites

## Estado
- Convite estático: GitHub Pages.
- RSVP: Supabase Edge Function `rsvp-v18`, versão 1.8.5.
- Evento: `ana-guilhermina-19-02-2027`.
- Limite: 3 acompanhantes adicionais ao titular.
- Dados obrigatórios: nome, parentesco/vínculo e faixa etária de cada pessoa.
- Faixas: criança (0–10), adolescente (11–17), adulto (18+).
- O convidado pode alterar a resposta no mesmo navegador.
- E-mail automático permanece desativado durante os testes.

## Instalação no Supabase
Use o projeto Supabase já compartilhado pelo Premium Invites Studio. Não crie outro projeto e não apague tabelas existentes.

1. Abra **SQL Editor** no projeto Supabase.
2. Execute `sql/01-estrutura-rsvp.sql`. O script cria a estrutura comum do RSVP e preserva tabelas/dados já existentes.
3. Execute `supabase/migrations/202612180001_rsvp_ana.sql`. Essa migration adiciona os campos de faixa etária e acompanhantes e configura somente o evento da Ana.
4. Abra **Edge Functions** e crie/publique uma função chamada exatamente `rsvp-v18`, usando o conteúdo completo de `supabase/functions/rsvp-v18/index.ts`.
5. Na configuração da função, deixe **Verify JWT** desativado. A função valida internamente o token aleatório do convidado e a chave privada do painel.
6. Confirme que as secrets do projeto incluem:
   - `SUPABASE_URL`
   - chave pública: `SUPABASE_PUBLISHABLE_KEYS` ou `SUPABASE_ANON_KEY`
   - chave de servidor: `SUPABASE_SECRET_KEYS` ou `SUPABASE_SERVICE_ROLE_KEY`
   
   A chave de servidor nunca deve ser colocada no `config.js), em HTML ou em qualquer arquivo público.
7. Depois de publicar a função, execute `sql/04-gerar-link-privado-painel.sql` no SQL Editor. Guarde o link retornado: ele é o acesso privado ao painel. Não o publique nem o envie em grupos.

**Importante:** não é necessário executar `sql/02-configurar-evento-exemplo.sql` se a migration da etapa 3 já foi executada. Esse arquivo é apenas uma alternativa para ajustar o cadastro do evento.

## Teste obrigatório antes de entregar
Faça os testes em uma janela anônima ou em um navegador que ainda não tenha confirmado presença:

1. Abra o convite e confirme como titular sem acompanhantes.
2. Consulte a confirmação e confira se nome e faixa etária aparecem corretamente.
3. Faça outro teste com três acompanhantes, preenchendo nome, parentesco e faixa etária de cada um.
4. Confira o resumo do convidado e o painel privado: devem aparecer o titular e os três acompanhantes, cada um com sua faixa etária.
5. No mesmo navegador, altere a resposta e confirme que o painel atualiza os dados, sem duplicar o registro.
6. Altere para “não poderei comparecer” e confira que o total de pessoas fica zero e não permanecem acompanhantes.
7. Teste o limite: uma quarta pessoa adicional deve ser recusada.

Use nomes fictícios nos testes. Não use dados reais dos convidados para validar o sistema.

## Diagnóstico rápido
- **503 / serviço não configurado:** confira as secrets da Edge Function.
- **404 / evento não configurado:** confira se a migration da Ana foi executada no projeto correto.
- **Erro de coluna inexistente:** execute primeiro `sql/01-estrutura-rsvp.sql` e depois a migration da Ana.
- **403 no painel:** gere novamente o link com `sql/04-gerar-link-privado-painel.sql`; executar esse SQL revoga o link anterior.
- **429:** limite temporário de solicitações; aguarde e tente novamente.

## Limite do que está validado
Os arquivos do repositório foram corrigidos. O RSVP só poderá ser considerado testado em produção depois que o SQL for executado, a Edge Function for publicada e os testes acima forem concluídos no Supabase/GitHub Pages.
