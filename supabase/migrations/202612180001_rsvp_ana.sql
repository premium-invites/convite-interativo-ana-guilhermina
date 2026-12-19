-- Ana Guilhermina | RSVP v1.8.5
-- Execute UMA VEZ no projeto Supabase compartilhado antes de publicar a Edge Function.
-- Não remove nem altera dados de convites anteriores.
begin;

alter table public.rsvp_confirmacoes
  add column if not exists faixa_etaria text,
  add column if not exists acompanhantes jsonb not null default '[]'::jsonb;

do $$
begin
  if not exists (select 1 from pg_constraint where conname='rsvp_faixa_etaria_valida') then
    alter table public.rsvp_confirmacoes add constraint rsvp_faixa_etaria_valida
      check (faixa_etaria is null or faixa_etaria in ('crianca','adolescente','adulto'));
  end if;
  if not exists (select 1 from pg_constraint where conname='rsvp_acompanhantes_array') then
    alter table public.rsvp_confirmacoes add constraint rsvp_acompanhantes_array
      check (case when jsonb_typeof(acompanhantes)='array' then jsonb_array_length(acompanhantes)<=20 else false end);
  end if;
end $$;

insert into public.rsvp_eventos
 (evento_id,ativo,permitir_alterar,permitir_acompanhantes,max_acompanhantes,
  exigir_nome_acompanhantes,exigir_parentesco_acompanhantes,
  coletar_faixa_etaria,sem_limite_acompanhantes)
values ('ana-guilhermina-19-02-2027',true,true,true,3,true,true,true,false)
on conflict (evento_id) do update set
 ativo=excluded.ativo,
 permitir_alterar=excluded.permitir_alterar,
 permitir_acompanhantes=excluded.permitir_acompanhantes,
 max_acompanhantes=excluded.max_acompanhantes,
 exigir_nome_acompanhantes=excluded.exigir_nome_acompanhantes,
 exigir_parentesco_acompanhantes=excluded.exigir_parentesco_acompanhantes,
 coletar_faixa_etaria=excluded.coletar_faixa_etaria,
 sem_limite_acompanhantes=excluded.sem_limite_acompanhantes;

insert into public.rsvp_email_config(evento_id,ativo,nome_evento,anexar_lista_excel)
values ('ana-guilhermina-19-02-2027',false,'Ana Guilhermina — XV anos',true)
on conflict (evento_id) do update set
 ativo=false,
 nome_evento=excluded.nome_evento,
 anexar_lista_excel=excluded.anexar_lista_excel;

commit;

-- Verificação: deve retornar 1 evento, limite 3 e as duas colunas novas.
select e.evento_id,e.permitir_acompanhantes,e.max_acompanhantes,
       exists(select 1 from information_schema.columns c where c.table_schema='public'
         and c.table_name='rsvp_confirmacoes' and c.column_name='faixa_etaria') as tem_faixa_etaria,
       exists(select 1 from information_schema.columns c where c.table_schema='public'
         and c.table_name='rsvp_confirmacoes' and c.column_name='acompanhantes') as tem_acompanhantes
from public.rsvp_eventos e where e.evento_id='ana-guilhermina-19-02-2027';
