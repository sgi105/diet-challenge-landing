-- 시즌7(토스) 결제 완료 → 참가 확정 문자 자동 발송. 2026-12-21 Rafa 요청 "확정 문자 자동으로".
-- 기존 send_sms_ssodaa(쏘다, DB 고정 IP 토큰)를 그대로 쓴다. 문구 정본 = coach_msg_templates 'paid_confirm_s7'.
-- 문구 행이 없으면 아무것도 보내지 않는다(문구 승인 전 안전장치).
-- 카드 결제는 INSERT 때 DONE, 가상계좌는 WAITING_FOR_DEPOSIT → 웹훅이 DONE으로 UPDATE. 둘 다 잡는다.

alter table public.toss_orders add column if not exists confirm_sms_at timestamptz;
alter table public.toss_orders add column if not exists confirm_sms_req bigint;

create or replace function public.trg_toss_s7_confirm_sms()
returns trigger
language plpgsql
security definer
set search_path to ''
as $$
declare
  v_tpl text; v_voc text; v_msg text;
begin
  if new.cohort_code <> '261130_team_run_season7' then return new; end if;
  if coalesce(new.status, '') <> 'DONE' then return new; end if;
  if new.confirm_sms_at is not null or coalesce(new.is_test, false) then return new; end if;
  if tg_op = 'UPDATE' and coalesce(old.status, '') = 'DONE' then return new; end if;
  if coalesce(new.phone, '') = '' then return new; end if;
  -- 같은 번호로 이미 확정 문자를 받은 시즌7 주문이 있으면 보내지 않는다(중복 결제).
  if exists (
    select 1 from public.toss_orders o
    where o.order_id <> new.order_id and o.cohort_code = new.cohort_code and o.confirm_sms_at is not null
      and right(regexp_replace(o.phone, '\D', '', 'g'), 8) = right(regexp_replace(new.phone, '\D', '', 'g'), 8)
  ) then return new; end if;

  select body into v_tpl from public.coach_msg_templates where key = 'paid_confirm_s7';
  if v_tpl is null then return new; end if;
  v_voc := public.name_vocative(new.name);
  v_msg := case when v_voc = '' then replace(replace(v_tpl, '{name_voc} 안녕!', '안녕!'), '{name_voc}', '')
                else replace(v_tpl, '{name_voc}', v_voc) end;
  new.confirm_sms_req := public.send_sms_ssodaa(new.phone, v_msg, '타잔런클럽 시즌7');
  new.confirm_sms_at := now();
  return new;
exception when others then
  return new;  -- 결제 기록은 어떤 경우에도 실패시키지 않는다.
end;
$$;

drop trigger if exists toss_s7_confirm_sms on public.toss_orders;
create trigger toss_s7_confirm_sms
  before insert or update of status on public.toss_orders
  for each row execute function public.trg_toss_s7_confirm_sms();
