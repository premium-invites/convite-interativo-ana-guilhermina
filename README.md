# Ana Guilhermina — Premium Invites

## Ligação entre GitHub Pages e Supabase

O convite não precisa de uma integração automática GitHub–Supabase para funcionar. O navegador abre o site publicado pelo GitHub Pages e o `config.js` faz as chamadas ao Supabase usando a URL e a chave pública do projeto. A Edge Function `rsvp-v18` recebe os cadastros, grava os dados e fornece a lista ao painel privado.

Projeto Supabase utilizado: `fzmwqtfcjxqmblraoxoc` (o mesmo endereço que já está no `config.js`).

## Diagnóstico verificado em 19/12/2026

- O projeto Supabase já tem a estrutura compartilhada de RSVP, RLS, `pgcrypto` no schema `extensions`, tabelas e a função de limite.
- Existem outros eventos e 87 confirmações no banco. **Não apagar, recriar nem limpar essas tabelas/dados.**
- A Edge Function `rsvp-v18` já existe e está ativa, mas o código publicado está atrás do arquivo atualizado do repositório.
- O evento `ana-guilhermina-19-02-2027` ainda não existe em `public.rsvp_eventos`. É a principal razão para o formulário da Ana não conseguir registrar confirmações.
- O convite já está configurado para usar lista Supabase, o evento correto, o endpoint `rsvp-v18` e limite de três acompanhantes.

## O que precisa ser feito no Supabase

### 1. Cadastrar o evento da Ana (SQL)

Abra o SQL Editor do projeto `fzmwqtfcjxqmblraoxoc` e execute o conteúdo completo de:

`supabase/migrations/202612180001_rsvp_ana.sql`

Essa migration adiciona/garante os campos de faixa etária e acompanhantes e cadastra o evento com:
- acompanhantes permitidos;
- máximo de 3 acompanhantes adicionais ao titular;
- nome e parentesco obrigatórios;
- coleta de faixa etária ativada;
- alteração de resposta permitida;
- quantidade livre desativada;
- notificações por e-mail desativadas.

A migration foi preparada para preservar os demais eventos. Ela não apaga confirmações.

**Não execute novamente `sql/01-estrutura-rsvp.sql` neste projeto:** a estrutura compartilhada já existe. Também não execute `sql/02-configurar-evento-exemplo.sql`; a migration específica da Ana já faz o cadastro.

### 2. Edge Function: já está publicada

A função `rsvp-v18` já está **ACTIVE**, na versão 3, com **Verify JWT desativado**. Conferi o código que está no Supabase: ele já aceita cadastro, alteração, faixa etária, acompanhantes, listagem e link privado do painel, preservando as regras por evento.

Portanto, **não precisa publicar outra função para a lista da Ana começar a funcionar**. O arquivo `supabase/functions/rsvp-v18/index.ts` do GitHub foi sincronizado com essa implementação compartilhada para manter o repositório coerente. Se decidir republicar para alinhar a versão/comentários, use o arquivo completo, não crie outra função e mantenha **Verify JWT desativado**.

**Importante:** esta versão foi alinhada ao código compartilhado que já está publicado, preservando as regras configuráveis por evento, inclusive coleta de idade opcional e acompanhantes sem limite fixo (com limite técnico do banco). Não publique uma cópia antiga ou uma versão simplificada específica da Ana no projeto compartilhado.

### 3. Secrets

O código usa as variáveis que o Supabase injeta nas Edge Functions:
- `SUPABASE_URL`
- `SUPABASE_PUBLISHABLE_KEYS` ou, como compatibilidade, `SUPABASE_ANON_KEY`
- `SUPABASE_SECRET_KEYS` ou, como compatibilidade, `SUPABASE_SERVICE_ROLE_KEY`

Não copie uma chave secreta para o GitHub nem para `config.js`. A chave publicável que está no `config.js` já corresponde ao projeto. Não é necessário criar secrets de e-mail: as notificações da Ana estão desligadas.

### 4. Gerar o link privado do painel

Depois de executar a migration, abra novamente o SQL Editor e execute:

`sql/04-gerar-link-privado-painel.sql`

Copie e guarde o link retornado. Ele contém a chave privada do painel. Envie apenas à pessoa responsável pelo evento. **Executar esse SQL outra vez revoga o link anterior e gera outro.**

## O que deve estar no GitHub

O site estático e os arquivos já estão no repositório:
- `config.js` com URL, chave publicável, ID do evento e nome da função;
- `index.html`, `rsvp.js` e `rsvp.css`;
- `painel-confirmacoes.html`;
- artes e arquivos de mídia da pasta `assets/`.

O GitHub Pages publica o site; ele não publica automaticamente SQL nem Edge Functions, a menos que exista uma integração/automação CI/CD configurada. Para este teste, atualize o Supabase manualmente conforme as etapas acima.

## Teste depois da publicação

1. Abra o convite publicado em uma janela anônima.
2. Faça uma confirmação fictícia sem acompanhantes.
3. Faça outra com três acompanhantes, preenchendo nome, parentesco e faixa etária de todos.
4. Abra o link privado e confira se a lista mostra titular e acompanhantes em linhas individuais.
5. Altere a resposta no mesmo navegador e confira se a lista atualiza sem duplicar o registro.
6. Teste a resposta negativa.
7. Tente adicionar um quarto acompanhante e confirme que o formulário bloqueia.

## Verificação do cadastro do evento

Depois da migration, esta consulta deve retornar exatamente uma linha, com `max_acompanhantes = 3`, `coletar_faixa_etaria = true`, `exigir_nome_acompanhantes = true`, `exigir_parentesco_acompanhantes = true` e `sem_limite_acompanhantes = false`:

```sql
select evento_id, ativo, permitir_alterar, permitir_acompanhantes,
       max_acompanhantes, exigir_nome_acompanhantes,
       exigir_parentesco_acompanhantes, coletar_faixa_etaria,
       sem_limite_acompanhantes
from public.rsvp_eventos
where evento_id = 'ana-guilhermina-19-02-2027';
```

O RSVP só estará validado depois que a migration e a função forem publicadas e os testes de cadastro e leitura forem concluídos.
