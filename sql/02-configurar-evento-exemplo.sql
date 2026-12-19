-- Ana Guilhermina — RSVP v1.8.4
-- Preferencialmente use a migration supabase/migrations/202612180001_rsvp_ana.sql.
-- Este arquivo permanece como alternativa de cadastro/ajuste do evento.
insert into public.rsvp_eventos
 (evento_id,ativo,permitir_alterar,permitir_acompanhantes,max_acompanhantes)
values ('ana-guilhermina-19-02-2027',true,true,true,3)
on conflict (evento_id) do update set
 ativo=excluded.ativo,
 permitir_alterar=excluded.permitir_alterar,
 permitir_acompanhantes=excluded.permitir_acompanhantes,
 max_acompanhantes=excluded.max_acompanhantes;

insert into public.rsvp_email_config(evento_id,ativo,nome_evento,anexar_lista_excel)
values ('ana-guilhermina-19-02-2027',false,'Ana Guilhermina — XV anos',true)
on conflict (evento_id) do update set
 ativo=false,
 nome_evento=excluded.nome_evento,
 anexar_lista_excel=excluded.anexar_lista_excel;
